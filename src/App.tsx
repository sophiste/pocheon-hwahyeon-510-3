import React, { useEffect, useMemo, useState } from 'react';
import { Box, Map, LayoutGrid, Columns, Calculator, SlidersHorizontal, X, Database } from 'lucide-react';
import { Scene3D } from './components/Scene3D';
import { SitePlan2D } from './components/SitePlan2D';
import { FloorPlan2D } from './components/FloorPlan2D';
import { ControlSidebar } from './components/ControlSidebar';
import { BudgetPanel } from './components/BudgetPanel';
import { ProjectManagerModal } from './components/ProjectManagerModal';
import {
  BudgetToggleState,
  INITIAL_BUDGET_STATE,
  calculateBudget,
  formatKrwMan,
} from './data/budgetSpec';
import { computeDynamicSite } from './data/siteTemplates';
import {
  buildShareUrl,
  createDefaultHwahyeonProject,
  deleteProject,
  fetchProjectById,
  listProjects,
  parseSharedProjectFromUrl,
  saveProject,
} from './services/projectStore';
import { CameraPreset, ViewMode, ViewerConfig } from './types/architecture';
import { RoadSide, SiteProject, SiteShapeType } from './types/project';

const INITIAL_CONFIG: ViewerConfig = {
  northAngleDeg: 0,
  archStyle: 'ando',
  structure: 'option1',
  ecoHeating: 'solarHybrid',
  conversionPyeong: 135,
  neighborSide: 'west',
  nongmakPos: { x: -7.2, z: -2.5 },
  season: 'winter',
  solarHour: 13.0,
  nightMode: false,
  atticMode: 'none',
  hasAttic: false,
  hasOutdoorKitchen: true,
  hasWaterBasin: false,
  windowStyle: 'framed',
  funOptions: {
    windowSeat: false,
    dutchDoor: false,
    screenPorch: false,
    sauna: false,
    firePitGamasot: false,
    rainwaterTank: false,
    vinePergola: false,
  },
  showRoof: true,
  showSightlines: true,
  showBarrierFree: true,
  showElectrical: true,
  showDimensions: true,
  showSunRay: true,
  selectedRoomId: 'living-kitchen',
};

export const App: React.FC = () => {
  const defaultProject = useMemo(() => createDefaultHwahyeonProject(INITIAL_CONFIG), []);
  const [projects, setProjects] = useState<SiteProject[]>([defaultProject]);
  const [activeProject, setActiveProject] = useState<SiteProject>(defaultProject);
  const [projectModalOpen, setProjectModalOpen] = useState(false);

  const [config, setConfig] = useState<ViewerConfig>(INITIAL_CONFIG);
  const [budgetState, setBudgetState] = useState<BudgetToggleState>(INITIAL_BUDGET_STATE);
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    typeof window !== 'undefined' && window.innerWidth <= 900 ? '3d' : 'split'
  );
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('hero');
  const [cameraTrigger, setCameraTrigger] = useState(0);
  const [isPlayingSun, setIsPlayingSun] = useState(false);

  const siteGeometry = useMemo(
    () => computeDynamicSite(activeProject),
    [activeProject.siteShape, activeProject.totalPyeong]
  );

  // Hydrate saved projects from DB (Supabase or LocalStorage) and support shared URL links (?project= or ?p=)
  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await listProjects(defaultProject);
      if (!mounted) return;
      setProjects(saved);

      const params = new URLSearchParams(window.location.search);
      const sharedId = params.get('project');
      const sharedSnapshot = parseSharedProjectFromUrl();
      if (sharedSnapshot) {
        setActiveProject(sharedSnapshot);
        setConfig({ ...INITIAL_CONFIG, ...sharedSnapshot.config });
        setBudgetState({ ...INITIAL_BUDGET_STATE, ...sharedSnapshot.budgetState });
      } else if (sharedId) {
        const found = await fetchProjectById(sharedId);
        if (found && mounted) {
          setActiveProject(found);
          setConfig({ ...INITIAL_CONFIG, ...found.config });
          setBudgetState({ ...INITIAL_BUDGET_STATE, ...found.budgetState });
        }
      }
    })();
    return () => {
      mounted = false;
    };
  }, [defaultProject]);

  const handleSelectProject = (p: SiteProject) => {
    setActiveProject(p);
    setConfig({ ...INITIAL_CONFIG, ...p.config });
    setBudgetState({ ...INITIAL_BUDGET_STATE, ...p.budgetState });
  };

  const handleSaveCurrentProject = async () => {
    const updated: SiteProject = { ...activeProject, config, budgetState };
    const { project } = await saveProject(updated);
    setActiveProject(project);
    const refreshed = await listProjects(defaultProject);
    setProjects(refreshed);
  };

  const handleCreateProject = async (draft: {
    name: string;
    address: string;
    region: string;
    latitude: number;
    totalPyeong: number;
    siteShape: SiteShapeType;
    roadSide: RoadSide;
    hasExistingNongmak: boolean;
  }) => {
    const newId = `site-${Date.now().toString(36)}`;
    const nextConversion = Math.min(135, Math.max(80, Math.round(draft.totalPyeong * 0.5)));
    const nextConfig: ViewerConfig = {
      ...INITIAL_CONFIG,
      conversionPyeong: nextConversion,
    };
    const newProject: SiteProject = {
      id: newId,
      name: draft.name,
      address: draft.address,
      region: draft.region,
      latitude: draft.latitude,
      totalPyeong: draft.totalPyeong,
      siteShape: draft.siteShape,
      roadSide: draft.roadSide,
      hasExistingNongmak: draft.hasExistingNongmak,
      config: nextConfig,
      budgetState: INITIAL_BUDGET_STATE,
      updatedAt: new Date().toISOString(),
    };
    const { project } = await saveProject(newProject);
    setActiveProject(project);
    setConfig(nextConfig);
    setBudgetState(INITIAL_BUDGET_STATE);
    const refreshed = await listProjects(defaultProject);
    setProjects(refreshed);
  };

  const handleDeleteProject = async (id: string) => {
    await deleteProject(id);
    const refreshed = await listProjects(defaultProject);
    setProjects(refreshed);
    if (activeProject.id === id) {
      handleSelectProject(defaultProject);
    }
  };

  const handleCopyShareLink = async () => {
    const currentSnapshot: SiteProject = { ...activeProject, config, budgetState };
    const shareUrl = buildShareUrl(currentSnapshot);
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareUrl);
    }
  };

  const liveBudget = calculateBudget(
    config.structure,
    config.conversionPyeong,
    config.hasAttic,
    budgetState,
    config.archStyle,
    config.ecoHeating,
    config.hasOutdoorKitchen,
    config.hasWaterBasin,
    config.windowStyle,
    config.atticMode,
    config.funOptions
  );

  const updateConfig = (patch: Partial<ViewerConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...patch };
      if (patch.atticMode !== undefined) {
        next.hasAttic = patch.atticMode !== 'none';
      } else if (patch.hasAttic !== undefined) {
        next.atticMode = patch.hasAttic ? (prev.atticMode === 'none' ? 'stair' : prev.atticMode) : 'none';
      }
      return next;
    });
  };

  const updateBudget = (patch: Partial<BudgetToggleState>) => {
    setBudgetState((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectCamera = (preset: CameraPreset) => {
    if (preset === 'attic') {
      setConfig((prev) => ({
        ...prev,
        atticMode: prev.atticMode === 'none' ? 'stair' : prev.atticMode,
        hasAttic: true,
        nightMode: true,
      }));
    }
    setCameraPreset(preset);
    setCameraTrigger((n) => n + 1);
    if (viewMode === 'site' || viewMode === 'floor' || viewMode === 'budget') {
      setViewMode('3d');
    }
    setMobilePanelOpen(false);
  };

  useEffect(() => {
    if (!isPlayingSun) return;
    const id = window.setInterval(() => {
      setConfig((prev) => {
        const nextHour = prev.solarHour + 0.15;
        return { ...prev, nightMode: false, solarHour: nextHour > 18.5 ? 6.5 : Number(nextHour.toFixed(2)) };
      });
    }, 120);
    return () => window.clearInterval(id);
  }, [isPlayingSun]);

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand">
          <div className="brand-mark">{activeProject.totalPyeong}평</div>
          <div>
            <h1>{activeProject.name}</h1>
            <p>{activeProject.address} · {activeProject.region}</p>
          </div>
          <button
            type="button"
            className="project-db-btn"
            onClick={() => setProjectModalOpen(true)}
          >
            <Database size={14} />
            <span>내 땅 / DB 저장</span>
          </button>
        </div>

        <nav className="view-tabs" aria-label="뷰 모드 선택">
          <button
            className={viewMode === 'split' ? 'active' : ''}
            onClick={() => setViewMode('split')}
          >
            <Columns size={15} />
            <span>3D + 도면 통합</span>
          </button>
          <button
            className={viewMode === '3d' ? 'active' : ''}
            onClick={() => setViewMode('3d')}
          >
            <Box size={15} />
            <span>3D 매스·일조</span>
          </button>
          <button
            className={viewMode === 'site' ? 'active' : ''}
            onClick={() => setViewMode('site')}
          >
            <Map size={15} />
            <span>300평 배치도</span>
          </button>
          <button
            className={viewMode === 'floor' ? 'active' : ''}
            onClick={() => setViewMode('floor')}
          >
            <LayoutGrid size={15} />
            <span>29.2평 평면도</span>
          </button>
          <button
            className={viewMode === 'budget' ? 'active' : ''}
            onClick={() => setViewMode('budget')}
          >
            <Calculator size={15} />
            <span>예산 ({formatKrwMan(liveBudget.totalMan)})</span>
          </button>
        </nav>
      </header>

      <div className="workspace">
        <main className={`viewport-area mode-${viewMode}`}>
          {(viewMode === '3d' || viewMode === 'split') && (
            <div className="pane pane-3d">
              <Scene3D
                key={`${activeProject.id}-${activeProject.siteShape}-${activeProject.totalPyeong}-${activeProject.hasExistingNongmak}`}
                config={config}
                cameraPreset={cameraPreset}
                cameraTrigger={cameraTrigger}
                siteGeometry={siteGeometry}
                hasExistingNongmak={activeProject.hasExistingNongmak}
              />
            </div>
          )}

          {viewMode === 'site' && (
            <div className="pane pane-full">
              <SitePlan2D
                config={config}
                onUpdateConfig={updateConfig}
                onJumpToFloor={() => setViewMode('floor')}
                siteGeometry={siteGeometry}
                projectMeta={{
                  name: activeProject.name,
                  address: activeProject.address,
                  hasExistingNongmak: activeProject.hasExistingNongmak,
                  roadSide: activeProject.roadSide,
                }}
              />
            </div>
          )}

          {viewMode === 'floor' && (
            <div className="pane pane-full">
              <FloorPlan2D
                config={config}
                onSelectRoom={(roomId) => updateConfig({ selectedRoomId: roomId })}
              />
            </div>
          )}

          {viewMode === 'budget' && (
            <div className="pane pane-full">
              <BudgetPanel
                config={config}
                budgetState={budgetState}
                onUpdateConfig={updateConfig}
                onUpdateBudget={updateBudget}
              />
            </div>
          )}

          {viewMode === 'split' && (
            <div className="pane-split-right">
              <div className="pane pane-half">
                <SitePlan2D
                  config={config}
                  onUpdateConfig={updateConfig}
                  onJumpToFloor={() => setViewMode('floor')}
                  siteGeometry={siteGeometry}
                  projectMeta={{
                    name: activeProject.name,
                    address: activeProject.address,
                    hasExistingNongmak: activeProject.hasExistingNongmak,
                    roadSide: activeProject.roadSide,
                  }}
                />
              </div>
              <div className="pane pane-half">
                <FloorPlan2D
                  config={config}
                  onSelectRoom={(roomId) => updateConfig({ selectedRoomId: roomId })}
                />
              </div>
            </div>
          )}
        </main>

        {mobilePanelOpen && (
          <div
            className="mobile-drawer-backdrop"
            onClick={() => setMobilePanelOpen(false)}
            aria-hidden="true"
          />
        )}

        <div className={`sidebar-drawer ${mobilePanelOpen ? 'open' : ''}`}>
          <div className="mobile-drawer-header">
            <div className="mobile-drawer-handle" />
            <div className="mobile-drawer-title-row">
              <strong>설계 옵션 · 스타일 · 카메라</strong>
              <button
                type="button"
                className="mobile-drawer-close"
                onClick={() => setMobilePanelOpen(false)}
              >
                <X size={16} />
                <span>닫기</span>
              </button>
            </div>
          </div>
          <ControlSidebar
            config={config}
            onUpdateConfig={updateConfig}
            cameraPreset={cameraPreset}
            onSelectCamera={handleSelectCamera}
            isPlayingSun={isPlayingSun}
            onTogglePlaySun={() => setIsPlayingSun((p) => !p)}
          />
        </div>

        {!mobilePanelOpen && (
          <button
            type="button"
            className="mobile-drawer-fab"
            onClick={() => setMobilePanelOpen(true)}
            aria-label="설계 옵션 열기"
          >
            <SlidersHorizontal size={16} />
            <span>옵션 · 스타일</span>
          </button>
        )}
      </div>

      <ProjectManagerModal
        isOpen={projectModalOpen}
        projects={projects}
        activeProject={activeProject}
        onClose={() => setProjectModalOpen(false)}
        onSelectProject={handleSelectProject}
        onCreateProject={handleCreateProject}
        onSaveCurrent={handleSaveCurrentProject}
        onDeleteProject={handleDeleteProject}
        onCopyShareLink={handleCopyShareLink}
      />
    </div>
  );
};

export default App;

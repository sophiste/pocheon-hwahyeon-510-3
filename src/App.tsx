import React, { useEffect, useState } from 'react';
import { Box, Map, LayoutGrid, Columns, Calculator, SlidersHorizontal, X } from 'lucide-react';
import { Scene3D } from './components/Scene3D';
import { SitePlan2D } from './components/SitePlan2D';
import { FloorPlan2D } from './components/FloorPlan2D';
import { ControlSidebar } from './components/ControlSidebar';
import { BudgetPanel } from './components/BudgetPanel';
import {
  BudgetToggleState,
  INITIAL_BUDGET_STATE,
  calculateBudget,
  formatKrwMan,
} from './data/budgetSpec';
import { CameraPreset, ViewMode, ViewerConfig } from './types/architecture';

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
  const [config, setConfig] = useState<ViewerConfig>(INITIAL_CONFIG);
  const [budgetState, setBudgetState] = useState<BudgetToggleState>(INITIAL_BUDGET_STATE);
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    typeof window !== 'undefined' && window.innerWidth <= 900 ? '3d' : 'split'
  );
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('hero');
  const [cameraTrigger, setCameraTrigger] = useState(0);
  const [isPlayingSun, setIsPlayingSun] = useState(false);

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
          <div className="brand-mark">510-3</div>
          <div>
            <h1>포천시 화현면 화현리 510-3 전원주택 건축 뷰어</h1>
            <p>남향 진입 세로형 300평 · 서측 4층 빌라 차폐 · 단층 29.2평 3-Bay · 안도 다다오 컨셉</p>
          </div>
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
                config={config}
                cameraPreset={cameraPreset}
                cameraTrigger={cameraTrigger}
              />
            </div>
          )}

          {viewMode === 'site' && (
            <div className="pane pane-full">
              <SitePlan2D
                config={config}
                onUpdateConfig={updateConfig}
                onJumpToFloor={() => setViewMode('floor')}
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
    </div>
  );
};

export default App;

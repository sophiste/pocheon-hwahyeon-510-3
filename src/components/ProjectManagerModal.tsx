import React, { useState } from 'react';
import { Database, Plus, Save, Share2, Trash2, Check, X, MapPin, Cloud, HardDrive } from 'lucide-react';
import { REGION_PRESETS, ROAD_SIDE_OPTIONS, SITE_SHAPE_OPTIONS } from '../data/siteTemplates';
import { isCloudDbEnabled } from '../services/projectStore';
import { RoadSide, SiteProject, SiteShapeType } from '../types/project';

interface ProjectManagerModalProps {
  isOpen: boolean;
  projects: SiteProject[];
  activeProject: SiteProject;
  onClose: () => void;
  onSelectProject: (project: SiteProject) => void;
  onCreateProject: (draft: {
    name: string;
    address: string;
    region: string;
    latitude: number;
    totalPyeong: number;
    siteShape: SiteShapeType;
    roadSide: RoadSide;
    hasExistingNongmak: boolean;
  }) => Promise<void>;
  onSaveCurrent: () => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
  onCopyShareLink: (easyMode?: boolean) => Promise<void>;
}

export const ProjectManagerModal: React.FC<ProjectManagerModalProps> = ({
  isOpen,
  projects,
  activeProject,
  onClose,
  onSelectProject,
  onCreateProject,
  onSaveCurrent,
  onDeleteProject,
  onCopyShareLink,
}) => {
  const [tab, setTab] = useState<'list' | 'create'>('list');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [regionIdx, setRegionIdx] = useState(1);
  const [totalPyeong, setTotalPyeong] = useState(200);
  const [siteShape, setSiteShape] = useState<SiteShapeType>('rectangle');
  const [roadSide, setRoadSide] = useState<RoadSide>('north');
  const [hasExistingNongmak, setHasExistingNongmak] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const flash = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(null), 2600);
  };

  const handleSave = async () => {
    setBusy(true);
    await onSaveCurrent();
    setBusy(false);
    flash(isCloudDbEnabled ? '클라우드 DB에 저장되었습니다!' : '내 브라우저 DB에 저장되었습니다!');
  };

  const handleShare = async (easyMode = false) => {
    await onCopyShareLink(easyMode);
    flash(
      easyMode
        ? '부모님용 간편 링크가 복사되었습니다! 카톡에 바로 보내보세요.'
        : '공유 링크가 복사되었습니다! 카톡에 붙여넣어 보세요.'
    );
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const region = REGION_PRESETS[regionIdx] || REGION_PRESETS[0];
    setBusy(true);
    await onCreateProject({
      name: name.trim() || `${address.trim() || '내 전원주택지'} (${totalPyeong}평)`,
      address: address.trim() || `${region.label.split(' ')[0]} 내 필지`,
      region: region.label,
      latitude: region.latitude,
      totalPyeong,
      siteShape,
      roadSide,
      hasExistingNongmak,
    });
    setBusy(false);
    setName('');
    setAddress('');
    setTab('list');
    flash('새 땅 프로젝트가 생성되어 3D/2D에 적용되었습니다!');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <Database size={18} />
            <div>
              <h3>내 땅 프로젝트 · DB 저장소</h3>
              <span className="db-status-pill">
                {isCloudDbEnabled ? (
                  <>
                    <Cloud size={11} /> Supabase 클라우드 DB 연결됨
                  </>
                ) : (
                  <>
                    <HardDrive size={11} /> 로컬 DB + 카톡 링크공유 활성 (Supabase 즉시 연동 가능)
                  </>
                )}
              </span>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="닫기">
            <X size={18} />
          </button>
        </div>

        <div className="modal-tabs">
          <button
            type="button"
            className={tab === 'list' ? 'active' : ''}
            onClick={() => setTab('list')}
          >
            저장된 내 땅 ({projects.length})
          </button>
          <button
            type="button"
            className={tab === 'create' ? 'active' : ''}
            onClick={() => setTab('create')}
          >
            <Plus size={14} /> 새 땅 만들기 (다른 필지 테스트)
          </button>
        </div>

        {statusMsg && (
          <div className="modal-toast">
            <Check size={14} /> {statusMsg}
          </div>
        )}

        {tab === 'list' ? (
          <div className="modal-body">
            <div className="current-project-bar">
              <div>
                <span className="cp-label">현재 작업 중인 프로젝트</span>
                <strong>{activeProject.name}</strong>
                <p>
                  {activeProject.address} · {activeProject.totalPyeong}평
                </p>
              </div>
              <div className="cp-actions">
                <button type="button" className="btn-primary" onClick={handleSave} disabled={busy}>
                  <Save size={14} />
                  <span>현재 상태 저장</span>
                </button>
                <button type="button" className="btn-outline" onClick={() => handleShare(false)}>
                  <Share2 size={14} />
                  <span>링크 복사</span>
                </button>
                <button type="button" className="btn-warm" onClick={() => handleShare(true)}>
                  <Share2 size={14} />
                  <span>부모님용 간편 링크</span>
                </button>
              </div>
            </div>

            <div className="project-list">
              {projects.map((p) => {
                const isActive = p.id === activeProject.id;
                return (
                  <div
                    key={p.id}
                    className={`project-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      onSelectProject(p);
                      onClose();
                    }}
                  >
                    <div className="project-item-main">
                      <div className="project-item-top">
                        <strong>{p.name}</strong>
                        {isActive && <span className="active-tag">현재 열림</span>}
                      </div>
                      <p>
                        <MapPin size={11} /> {p.address} · {p.totalPyeong}평 ·{' '}
                        {SITE_SHAPE_OPTIONS.find((s) => s.id === p.siteShape)?.label || p.siteShape}
                      </p>
                    </div>
                    {!p.isDefault && (
                      <button
                        type="button"
                        className="icon-danger-btn"
                        title="삭제"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteProject(p.id);
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <form className="modal-body modal-form" onSubmit={handleCreateSubmit}>
            <div className="form-grid">
              <label className="form-field">
                <span>프로젝트 이름</span>
                <input
                  type="text"
                  placeholder="예: 양평 부모님 은퇴주택 200평"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="form-field">
                <span>지번 / 주소</span>
                <input
                  type="text"
                  placeholder="예: 경기도 양평군 서종면 OO리 123-4"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </label>
            </div>

            <div className="form-grid">
              <label className="form-field">
                <span>지역 (위도·일조량 자동 반영)</span>
                <select value={regionIdx} onChange={(e) => setRegionIdx(Number(e.target.value))}>
                  {REGION_PRESETS.map((r, idx) => (
                    <option key={r.label} value={idx}>
                      {r.label} — {r.frostNote}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-field">
                <span>대지 면적 ({totalPyeong}평 / {Math.round(totalPyeong * 3.3058)}㎡)</span>
                <input
                  type="range"
                  min={100}
                  max={500}
                  step={10}
                  value={totalPyeong}
                  onChange={(e) => setTotalPyeong(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="form-field">
              <span>대지 모양 선택</span>
              <div className="shape-grid">
                {SITE_SHAPE_OPTIONS.map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    className={`shape-card ${siteShape === opt.id ? 'active' : ''}`}
                    onClick={() => setSiteShape(opt.id)}
                  >
                    <strong>{opt.label}</strong>
                    <span>{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-grid">
              <label className="form-field">
                <span>도로 진입 방향</span>
                <select value={roadSide} onChange={(e) => setRoadSide(e.target.value as RoadSide)}>
                  {ROAD_SIDE_OPTIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-checkbox">
                <input
                  type="checkbox"
                  checked={hasExistingNongmak}
                  onChange={(e) => setHasExistingNongmak(e.target.checked)}
                />
                <span>기존 10평 농막(별채)이 이미 있음</span>
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary full" disabled={busy}>
                <Plus size={15} />
                <span>이 땅으로 3D · 배치도 · 견적 즉시 생성 & 저장</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

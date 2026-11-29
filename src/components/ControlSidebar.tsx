import React from 'react';
import {
  Compass,
  Sun,
  Moon,
  Sparkles,
  Layers,
  Building2,
  Eye,
  Accessibility,
  Play,
  Pause,
  Camera,
  Home,
  Ruler,
  Info,
} from 'lucide-react';
import {
  ARCH_STYLE_SPECS,
  ECO_HEATING_SPECS,
  ROOMS,
  SEASON_SOLAR_DATA,
  SITE_TOTAL_PYEONG,
  STRUCTURE_COMPARISON,
  computeSunPosition,
} from '../data/siteSpec';
import {
  ArchitectureStyle,
  CameraPreset,
  EcoHeatingOption,
  SeasonPreset,
  ViewerConfig,
} from '../types/architecture';

interface ControlSidebarProps {
  config: ViewerConfig;
  onUpdateConfig: (patch: Partial<ViewerConfig>) => void;
  cameraPreset: CameraPreset;
  onSelectCamera: (preset: CameraPreset) => void;
  isPlayingSun: boolean;
  onTogglePlaySun: () => void;
}

const CAMERA_BUTTONS: { id: CameraPreset; label: string }[] = [
  { id: 'hero', label: '전체 조감' },
  { id: 'entry', label: '진입 시퀀스' },
  { id: 'garden', label: '수공간·남향' },
  { id: 'livingView', label: '거실→운악산' },
  { id: 'masterView', label: '안방→숲·마당' },
  { id: 'kitchenView', label: '주방→거실뷰' },
  { id: 'eastWall', label: '서측 차폐벽' },
  { id: 'attic', label: '다락 별하늘' },
  { id: 'top', label: '배치 탑뷰' },
];

export const ControlSidebar: React.FC<ControlSidebarProps> = ({
  config,
  onUpdateConfig,
  cameraPreset,
  onSelectCamera,
  isPlayingSun,
  onTogglePlaySun,
}) => {
  const structInfo = STRUCTURE_COMPARISON[config.structure];
  const seasonInfo = SEASON_SOLAR_DATA[config.season];
  const sun = computeSunPosition(config.season, config.solarHour);
  const selectedRoom = ROOMS.find((r) => r.id === config.selectedRoomId) || null;
  const farmPyeong = Math.round((SITE_TOTAL_PYEONG - config.conversionPyeong) * 10) / 10;

  const hourInt = Math.floor(config.solarHour);
  const minInt = Math.round((config.solarHour - hourInt) * 60);
  const timeStr = `${String(hourInt).padStart(2, '0')}:${String(minInt).padStart(2, '0')}`;

  return (
    <aside className="sidebar">
      {/* 1. Architectural Style, Structure & Eco Heating Comparison */}
      <section className="panel-section">
        <div className="section-header">
          <Building2 size={15} />
          <h3>건축 스타일 · 구조 · 친환경 난방 비교</h3>
        </div>

        <div className="preset-grid">
          {(
            [
              'ando',
              'hanokModern',
              'passiveShed',
              'geniusPavilion',
              'yooCourtyard',
              'localApt',
            ] as ArchitectureStyle[]
          ).map((st) => (
            <button
              key={st}
              className={config.archStyle === st ? 'preset-btn active' : 'preset-btn'}
              onClick={() => onUpdateConfig({ archStyle: st })}
            >
              {ARCH_STYLE_SPECS[st].shortLabel}
            </button>
          ))}
        </div>

        <div className="spec-card">
          <div className="spec-card-top">
            <strong>{ARCH_STYLE_SPECS[config.archStyle].title}</strong>
          </div>
          <p className="spec-meta">{ARCH_STYLE_SPECS[config.archStyle].architectRef}</p>
          <p className="spec-meta">{ARCH_STYLE_SPECS[config.archStyle].summary}</p>
          <div className="spec-kv">
            <span>비·눈 배수</span>
            <strong>{ARCH_STYLE_SPECS[config.archStyle].rainSnowRating}</strong>
          </div>
        </div>

        <div className="segmented-control three">
          <button
            className={config.structure === 'option1' ? 'active' : ''}
            onClick={() => onUpdateConfig({ structure: 'option1' })}
          >
            1안: 목구조
          </button>
          <button
            className={config.structure === 'option2' ? 'active' : ''}
            onClick={() => onUpdateConfig({ structure: 'option2' })}
          >
            2안: RC노출
          </button>
          <button
            className={config.structure === 'option3' ? 'active' : ''}
            onClick={() => onUpdateConfig({ structure: 'option3' })}
          >
            3안: 조립식(29.8평)
          </button>
        </div>

        <div className="control-row">
          <div className="control-label">
            <span>친환경 난방 방식 (포천 -15℃ 대응)</span>
          </div>
          <div className="segmented-control three">
            {(
              [
                { id: 'boiler', label: '일반 보일러' },
                { id: 'solarHybrid', label: '태양광+환기' },
                { id: 'geothermal', label: '지열 히트펌프' },
              ] as { id: EcoHeatingOption; label: string }[]
            ).map((h) => (
              <button
                key={h.id}
                className={config.ecoHeating === h.id ? 'active' : ''}
                onClick={() => onUpdateConfig({ ecoHeating: h.id })}
              >
                {h.label}
              </button>
            ))}
          </div>
          <p className="solar-note">
            예상 겨울 난방비: <strong>{ECO_HEATING_SPECS[config.ecoHeating].winterMonthlyBill}</strong>
          </p>
        </div>

        <div className="control-row">
          <div className="control-label">
            <span>다락방 옵션 (경사지붕 서비스 면적 · 세금無)</span>
          </div>
          <div className="segmented-control three">
            {(
              [
                { id: 'none', label: '다락 없음' },
                { id: 'ladder', label: '사다리 창고(+650만)' },
                { id: 'stair', label: '별자리 다락(+5.5평)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                className={config.atticMode === opt.id ? 'active' : ''}
                onClick={() => onUpdateConfig({ atticMode: opt.id })}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {config.atticMode === 'ladder' && (
            <p className="solar-note">
              다용도실·복도 상부 <strong>4.5평 창고</strong> + 패시브 고기밀 접이식 천장 사다리 (1층 면적 0평 차지)
            </p>
          )}
        </div>

        <div className="toggle-grid">
          <button
            className={config.windowStyle === 'framed' ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() =>
              onUpdateConfig({ windowStyle: config.windowStyle === 'framed' ? 'full' : 'framed' })
            }
          >
            <Eye size={13} />
            <span>{config.windowStyle === 'framed' ? '절제형 액자창' : '대형 통창'}</span>
          </button>
          <button
            className={config.hasWaterBasin ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => onUpdateConfig({ hasWaterBasin: !config.hasWaterBasin })}
          >
            <Layers size={13} />
            <span>{config.hasWaterBasin ? '수공간(연못) ON' : '현무암 정원(물X)'}</span>
          </button>
          <button
            className={config.hasOutdoorKitchen ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => onUpdateConfig({ hasOutdoorKitchen: !config.hasOutdoorKitchen })}
          >
            <Home size={13} />
            <span>외부 주방·파고라</span>
          </button>
          <button
            className={config.nightMode ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => onUpdateConfig({ nightMode: !config.nightMode })}
          >
            <Moon size={13} />
            <span>야간 별자리 모드</span>
          </button>
        </div>

        <div className="control-row">
          <div className="control-label">
            <span>🌍 글로벌 시골집 재미·실용 옵션 (1~7번)</span>
          </div>
          <div className="toggle-grid">
            {(
              [
                { key: 'windowSeat', label: '① 윈도우 시트 (+120만)' },
                { key: 'dutchDoor', label: '② 더치 도어 (+85만)' },
                { key: 'screenPorch', label: '③ 스크린 포치 (+240만)' },
                { key: 'sauna', label: '④ 1평 편백 사우나 (+340만)' },
                { key: 'firePitGamasot', label: '⑤ 가마솥·화덕 (+180만)' },
                { key: 'rainwaterTank', label: '⑥ 빗물 탱크 1톤 (+75만)' },
                { key: 'vinePergola', label: '⑦ 포도 덩굴 파고라 (+90만)' },
              ] as const
            ).map((item) => {
              const active = config.funOptions[item.key];
              return (
                <button
                  key={item.key}
                  className={active ? 'toggle-btn active' : 'toggle-btn'}
                  onClick={() =>
                    onUpdateConfig({
                      funOptions: {
                        ...config.funOptions,
                        [item.key]: !active,
                      },
                    })
                  }
                >
                  <Sparkles size={12} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="spec-card">
          <div className="spec-card-top">
            <strong>{structInfo.title}</strong>
            <span className="tag-pill">{structInfo.badge}</span>
          </div>
          <p className="spec-meta">{structInfo.wallSpec}</p>
          <div className="spec-kv">
            <span>기본 건축비</span>
            <strong>{structInfo.costIndex}</strong>
          </div>
          {config.hasAttic && (
            <div className="spec-kv">
              <span>다락·천창 추가</span>
              <strong style={{ color: '#b45309' }}>{structInfo.atticCostAdd}</strong>
            </div>
          )}
          <div className="spec-kv">
            <span>예상 공기</span>
            <strong>{structInfo.constructionPeriod}</strong>
          </div>
          <ul className="spec-list">
            {structInfo.pros.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. Orientation, Conversion Split & Context */}
      <section className="panel-section">
        <div className="section-header">
          <Compass size={15} />
          <h3>방위 · 가분할 · 주변 맥락 조정</h3>
        </div>

        <div className="control-row">
          <div className="control-label">
            <span>진북 방위각 (기본 0° = 정남향 운악산)</span>
            <span className="mono">{config.northAngleDeg}°</span>
          </div>
          <input
            type="range"
            min={-180}
            max={180}
            step={5}
            value={config.northAngleDeg}
            onChange={(e) => onUpdateConfig({ northAngleDeg: Number(e.target.value) })}
          />
          <div className="quick-chips">
            {[
              { label: '정남향(0°)', val: 0 },
              { label: '남동향(-25°)', val: -25 },
              { label: '남서향(+25°)', val: 25 },
            ].map((q) => (
              <button
                key={q.val}
                className={config.northAngleDeg === q.val ? 'chip active' : 'chip'}
                onClick={() => onUpdateConfig({ northAngleDeg: q.val })}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-row">
          <div className="control-label">
            <span>대지 농지전용 가분할</span>
            <span className="mono">
              대지 {config.conversionPyeong}평 / 농지 {farmPyeong}평
            </span>
          </div>
          <input
            type="range"
            min={120}
            max={150}
            step={5}
            value={config.conversionPyeong}
            onChange={(e) => onUpdateConfig({ conversionPyeong: Number(e.target.value) })}
          />
        </div>

        <div className="control-row">
          <div className="control-label">
            <span>인접 4층 빌라·창고 방향</span>
          </div>
          <div className="quick-chips">
            {(
              [
                { id: 'west', label: '서측(기본)' },
                { id: 'east', label: '동측' },
                { id: 'northeast', label: '북동측' },
                { id: 'north', label: '북측' },
              ] as const
            ).map((n) => (
              <button
                key={n.id}
                className={config.neighborSide === n.id ? 'chip active' : 'chip'}
                onClick={() => onUpdateConfig({ neighborSide: n.id })}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-row">
          <div className="control-label">
            <span>완성 농막 위치 (2D 배치도 드래그 가능)</span>
            <span className="mono">
              X:{config.nongmakPos.x}m, Z:{config.nongmakPos.z}m
            </span>
          </div>
          <div className="dual-sliders">
            <input
              type="range"
              min={-15}
              max={10}
              step={0.5}
              value={config.nongmakPos.x}
              onChange={(e) =>
                onUpdateConfig({
                  nongmakPos: { ...config.nongmakPos, x: Number(e.target.value) },
                })
              }
            />
            <input
              type="range"
              min={-21}
              max={24}
              step={0.5}
              value={config.nongmakPos.z}
              onChange={(e) =>
                onUpdateConfig({
                  nongmakPos: { ...config.nongmakPos, z: Number(e.target.value) },
                })
              }
            />
          </div>
        </div>
      </section>

      {/* 3. Solar Simulation */}
      <section className="panel-section">
        <div className="section-header">
          <Sun size={15} />
          <h3>포천 화현면 일조·처마 시뮬레이션</h3>
        </div>
        <div className="segmented-control three">
          {(['summer', 'equinox', 'winter'] as SeasonPreset[]).map((s) => (
            <button
              key={s}
              className={config.season === s ? 'active' : ''}
              onClick={() => onUpdateConfig({ season: s, nightMode: false })}
            >
              {SEASON_SOLAR_DATA[s].label.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="control-row">
          <div className="control-label">
            <span>시각 · 태양 고도 {Math.max(0, sun.altitudeDeg).toFixed(1)}°</span>
            <div className="inline-actions">
              <span className="mono">{timeStr}</span>
              <button className="icon-btn" onClick={onTogglePlaySun} title="일조 자동 재생">
                {isPlayingSun ? <Pause size={13} /> : <Play size={13} />}
              </button>
            </div>
          </div>
          <input
            type="range"
            min={6}
            max={19}
            step={0.25}
            value={config.solarHour}
            onChange={(e) => onUpdateConfig({ solarHour: Number(e.target.value), nightMode: false })}
          />
          <p className="solar-note">{seasonInfo.description}</p>
        </div>
      </section>

      {/* 4. Camera Presets & Layers */}
      <section className="panel-section">
        <div className="section-header">
          <Camera size={15} />
          <h3>카메라 시점 & 건축 레이어</h3>
        </div>
        <div className="preset-grid">
          {CAMERA_BUTTONS.map((btn) => (
            <button
              key={btn.id}
              className={cameraPreset === btn.id ? 'preset-btn active' : 'preset-btn'}
              onClick={() => onSelectCamera(btn.id)}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="toggle-grid">
          <button
            className={config.showRoof ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => onUpdateConfig({ showRoof: !config.showRoof })}
          >
            <Home size={13} />
            <span>{config.showRoof ? '지붕 표시 중' : '지붕 열림(내부)'}</span>
          </button>
          <button
            className={config.showSightlines ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => onUpdateConfig({ showSightlines: !config.showSightlines })}
          >
            <Eye size={13} />
            <span>차경·차폐 시선</span>
          </button>
          <button
            className={config.showBarrierFree ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => onUpdateConfig({ showBarrierFree: !config.showBarrierFree })}
          >
            <Accessibility size={13} />
            <span>무장애 0mm 동선</span>
          </button>
          <button
            className={config.showElectrical ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => onUpdateConfig({ showElectrical: !config.showElectrical })}
          >
            <Sun size={13} />
            <span>콘센트·조명 도면</span>
          </button>
          <button
            className={config.showDimensions ? 'toggle-btn active' : 'toggle-btn'}
            onClick={() => onUpdateConfig({ showDimensions: !config.showDimensions })}
          >
            <Ruler size={13} />
            <span>치수선 표시</span>
          </button>
        </div>
      </section>

      {/* 5. Room Inspector */}
      <section className="panel-section">
        <div className="section-header">
          <Layers size={15} />
          <h3>실별 공간 구성 (총 29.2평 / 96.6㎡)</h3>
        </div>
        <div className="room-chips">
          {ROOMS.map((r) => (
            <button
              key={r.id}
              className={config.selectedRoomId === r.id ? 'room-chip active' : 'room-chip'}
              onClick={() =>
                onUpdateConfig({
                  selectedRoomId: config.selectedRoomId === r.id ? null : r.id,
                })
              }
            >
              <span>{r.name}</span>
              <span className="mono">{r.pyeong}평</span>
            </button>
          ))}
        </div>

        {selectedRoom ? (
          <div className="room-detail-card">
            <div className="spec-card-top">
              <strong>{selectedRoom.name}</strong>
              <span className="mono">
                {selectedRoom.pyeong}평 ({selectedRoom.sqm}㎡)
              </span>
            </div>
            <p className="spec-meta">마감: {selectedRoom.floorMaterial}</p>
            <ul className="spec-list">
              {selectedRoom.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
            <div className="bf-callout">
              <Accessibility size={13} />
              <span>{selectedRoom.barrierFreeNote}</span>
            </div>
          </div>
        ) : (
          <div className="empty-hint">
            <Info size={13} />
            <span>위 실 버튼이나 2D 평면도의 실을 클릭하면 상세 스펙이 표시됩니다.</span>
          </div>
        )}
      </section>
    </aside>
  );
};

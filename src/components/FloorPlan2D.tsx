import React from 'react';
import { HOUSE_SIZE, ROOMS } from '../data/siteSpec';
import { ViewerConfig } from '../types/architecture';

interface FloorPlan2DProps {
  config: ViewerConfig;
  onSelectRoom: (roomId: string | null) => void;
}

export const FloorPlan2D: React.FC<FloorPlan2DProps> = ({ config, onSelectRoom }) => {
  const W = HOUSE_SIZE.width; // 14.2m
  const D = HOUSE_SIZE.depth; // 6.8m

  return (
    <div className="plan-canvas-wrap">
      <div className="plan-floating-badge">
        <span>
          단층 29.2평 평면도 (3-Bay 남향 · 96.6㎡
          {config.atticMode === 'ladder'
            ? ' + 사다리 창고 다락 4.5평'
            : config.atticMode === 'stair'
              ? ' + 별자리 다락 5.5평'
              : ''}
          )
        </span>
        <span className="badge-sub">
          서측 4층 빌라 차단벽 · 북측 텃밭 보조출입 · 전 구간 단차 0mm
        </span>
      </div>

      <svg viewBox="-2.6 -2.4 19.6 13.0" className="arch-svg">
        <defs>
          <pattern id="concHatch" width="0.35" height="0.35" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="0.35" height="0.35" fill="#64748b" />
            <line x1="0" y1="0" x2="0" y2="0.35" stroke="#334155" strokeWidth="0.08" />
          </pattern>
          <pattern id="woodWallHatch" width="0.4" height="0.4" patternUnits="userSpaceOnUse">
            <rect width="0.4" height="0.4" fill="#9c8a72" />
            <line x1="0" y1="0.2" x2="0.4" y2="0.2" stroke="#6e5e49" strokeWidth="0.06" />
          </pattern>
          <pattern id="waterMini" width="0.8" height="0.4" patternUnits="userSpaceOnUse">
            <rect width="0.8" height="0.4" fill="#c7e2ec" />
            <line x1="0.1" y1="0.2" x2="0.6" y2="0.2" stroke="#7fb3c6" strokeWidth="0.05" />
          </pattern>
        </defs>

        {/* North Garden, Outdoor Mudroom Faucet & Exterior Mechanical Room */}
        <g>
          <rect x={2.8} y={-1.7} width={3.4} height={1.25} fill="#e4eadc" stroke="#65a30d" strokeWidth="0.05" strokeDasharray="0.16 0.1" />
          <text x={4.5} y={-1.15} fontSize="0.26" fontWeight="700" fill="#3f6212" textAnchor="middle">
            ↑ 북측 텃밭 · 농막 직결 (보조출입문)
          </text>
          <text x={4.5} y={-0.75} fontSize="0.21" fill="#4d7c0f" textAnchor="middle">
            외부 흙털이 온수 부동전 · 장화 세척장
          </text>
          {/* Outdoor Frost-Free Faucet Symbol */}
          <circle cx={3.55} cy={-0.25} r={0.14} fill="#0284c7" stroke="#ffffff" strokeWidth="0.04" />
          <text x={3.55} y={-0.02} fontSize="0.16" fontWeight="700" fill="#0369a1" textAnchor="middle">
            부동전
          </text>

          {/* 6. Exterior-Only Mechanical / Boiler / Solar Inverter Closet */}
          <rect x={7.0} y={-1.05} width={2.45} height={1.05} fill="#e2e8f0" stroke="#334155" strokeWidth="0.07" />
          <line x1={7.85} y1={-1.05} x2={8.6} y2={-1.05} stroke="#faf9f6" strokeWidth="0.14" />
          <line x1={7.85} y1={-1.05} x2={7.85} y2={-1.72} stroke="#334155" strokeWidth="0.07" />
          <path d="M 7.85 -1.72 A 0.67 0.67 0 0 1 8.52 -1.05" fill="none" stroke="#475569" strokeWidth="0.04" strokeDasharray="0.1 0.08" />
          <text x={8.22} y={-0.58} fontSize="0.21" fontWeight="700" fill="#1e293b" textAnchor="middle">
            외부 전용 기계실
          </text>
          <text x={8.22} y={-0.28} fontSize="0.16" fill="#475569" textAnchor="middle">
            보일러·인버터·분배기(무소음)
          </text>
        </g>

        {/* West 4-Story Villa Privacy Shield Banner */}
        <text
          x={-1.55}
          y={D / 2}
          fontSize="0.33"
          fontWeight="700"
          fill="#991b1b"
          textAnchor="middle"
          transform={`rotate(-90 -1.55 ${D / 2})`}
        >
          서측: 4층 빌라 시선·서향 차단벽 (무창)
        </text>

        {/* South Terrace, Water Basin & Barrier-Free Ramp */}
        <rect x={0} y={D} width={W} height={1.25} fill="#e6e1d8" stroke="#9ca3af" strokeWidth="0.05" />
        <text x={3.0} y={D + 0.72} fontSize="0.28" fill="#57534e" textAnchor="middle">
          남측 외부 테라스 (단차 0mm · 운악산 조망)
        </text>
        <rect x={6.0} y={D + 1.25} width={6.0} height={1.65} fill="url(#waterMini)" stroke="#4d7e91" strokeWidth="0.06" />
        <text x={9.0} y={D + 2.2} fontSize="0.32" fontWeight="600" fill="#1e4e61" textAnchor="middle">
          얕은 수공간 (Water Basin · 하늘·운악산 반사)
        </text>

        {/* South-East Concrete Barrier-Free Ramp from South Entry */}
        <g>
          <rect
            x={12.2}
            y={D + 1.25}
            width={2.0}
            height={2.1}
            fill={config.showBarrierFree ? '#fef3c7' : '#e2dfd9'}
            stroke={config.showBarrierFree ? '#d97706' : '#78716c'}
            strokeWidth="0.06"
          />
          <line x1={13.2} y1={D + 3.05} x2={13.2} y2={D + 1.55} stroke="#b45309" strokeWidth="0.07" />
          <polygon points={`13.2,${D + 1.45} 12.96,${D + 1.85} 13.44,${D + 1.85}`} fill="#b45309" />
          <text x={13.2} y={D + 2.55} fontSize="0.25" fontWeight="700" fill="#78350f" textAnchor="middle">
            1:12 램프
          </text>
          <text x={13.2} y={D + 3.0} fontSize="0.2" fill="#92400e" textAnchor="middle">
            남측 진입 연결
          </text>
        </g>

        {/* Room Polygons (Interactive) */}
        {ROOMS.map((room) => {
          const isSelected = config.selectedRoomId === room.id;
          return (
            <g
              key={room.id}
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectRoom(isSelected ? null : room.id)}
            >
              <rect
                x={room.x}
                y={room.z}
                width={room.w}
                height={room.d}
                fill={room.color}
                stroke={isSelected ? '#2563eb' : '#94a3b8'}
                strokeWidth={isSelected ? 0.14 : 0.05}
              />
              {isSelected && (
                <rect
                  x={room.x + 0.06}
                  y={room.z + 0.06}
                  width={room.w - 0.12}
                  height={room.d - 0.12}
                  fill="#3b82f6"
                  fillOpacity="0.12"
                  pointerEvents="none"
                />
              )}
            </g>
          );
        })}

        {/* Architectural Furniture & Fixtures */}
        <g stroke="#64748b" strokeWidth="0.04" fill="#ffffff" fillOpacity="0.72" pointerEvents="none">
          {/* Master Bedroom */}
          <rect x={0.45} y={3.4} width={1.85} height={2.1} rx="0.08" />
          <rect x={0.6} y={3.52} width={0.7} height={0.38} rx="0.06" fill="#e2e8f0" />
          <rect x={1.45} y={3.52} width={0.7} height={0.38} rx="0.06" fill="#e2e8f0" />

          {/* Dress Room & En-suite Bath */}
          <rect x={0.22} y={0.25} width={1.25} height={0.55} fill="#cbd5e1" />
          <rect x={1.75} y={0.25} width={1.25} height={0.9} fill="#e0f2fe" />
          <circle cx={2.6} cy={1.85} r={0.24} />

          {/* Utility / Sub-Kitchen (보조주방 2구 인덕션·싱크볼 + 김치냉장고·세탁기) */}
          <rect x={3.38} y={0.28} width={0.72} height={0.65} fill="#cbd5e1" />
          <rect x={5.18} y={0.28} width={0.72} height={0.65} fill="#cbd5e1" />
          <rect x={3.38} y={1.25} width={1.85} height={0.58} fill="#dbeafe" stroke="#475569" strokeWidth="0.04" />
          <text x={4.3} y={1.6} fontSize="0.17" fontWeight="700" fill="#1e3a8a" textAnchor="middle">
            보조주방 (2구·싱크)
          </text>

          {/* Guest Room / Study */}
          <rect x={3.45} y={3.45} width={1.45} height={0.65} rx="0.05" />
          <rect x={3.55} y={4.85} width={1.8} height={1.1} rx="0.08" />

          {/* Living + Kitchen (ㄷ자형 주방) */}
          <path
            d="M 6.65 0.35 L 11.45 0.35 L 11.45 2.15 L 10.75 2.15 L 10.75 1.05 L 7.35 1.05 L 7.35 2.15 L 6.65 2.15 Z"
            fill="#e2e8f0"
            stroke="#475569"
            strokeWidth="0.05"
          />
          {/* 6-Person Dining Table */}
          <rect x={7.55} y={2.45} width={2.4} height={1.05} rx="0.08" />
          {[7.9, 8.75, 9.6].map((cx) => (
            <React.Fragment key={`chair-${cx}`}>
              <rect x={cx - 0.18} y={2.18} width={0.36} height={0.2} rx="0.04" />
              <rect x={cx - 0.18} y={3.58} width={0.36} height={0.2} rx="0.04" />
            </React.Fragment>
          ))}
          {/* Living Sofa facing South Unaksan */}
          <rect x={7.3} y={4.55} width={3.1} height={0.85} rx="0.1" />
          <rect x={8.1} y={5.6} width={1.5} height={0.55} rx="0.06" />

          {/* Public Bathroom + External Dry Vanity (건식 세면대 분리) */}
          <rect x={12.45} y={0.28} width={0.95} height={0.8} fill="#e0f2fe" />
          <circle cx={13.55} cy={1.65} r={0.22} />
          <rect x={11.62} y={1.72} width={0.54} height={0.76} rx="0.06" fill="#e0f2fe" stroke="#0284c7" strokeWidth="0.05" />
          <circle cx={11.89} cy={2.1} r={0.14} fill="#ffffff" stroke="#0284c7" strokeWidth="0.04" />
          <text x={11.52} y={2.15} fontSize="0.16" fontWeight="700" fill="#0369a1" textAnchor="end">
            건식세면대
          </text>

          {/* Entry Sunroom: 42cm Built-in Shoe Bench & Planters */}
          <rect x={12.4} y={2.8} width={0.55} height={1.45} fill="#cbd5e1" />
          <rect x={12.4} y={4.95} width={0.55} height={1.15} rx="0.06" fill="#fde68a" stroke="#b45309" strokeWidth="0.05" />
          <text x={12.68} y={5.58} fontSize="0.16" fontWeight="700" fill="#78350f" textAnchor="middle">
            42cm벤치
          </text>
          <circle cx={13.65} cy={6.15} r={0.25} fill="#86efac" stroke="#15803d" />

          {/* Living Room Smart Wallpad (월패드: CCTV·인터폰·보일러·일괄소등) */}
          <rect x={11.96} y={2.75} width={0.18} height={0.52} rx="0.04" fill="#4f46e5" stroke="#ffffff" strokeWidth="0.03" />
          <text x={11.85} y={3.06} fontSize="0.18" fontWeight="700" fill="#4338ca" textAnchor="end">
            월패드(CCTV·보일러)
          </text>

          {/* Optional Fun Option 1: Window Seat (창가 붙박이 벤치) */}
          {config.funOptions.windowSeat && (
            <g>
              <rect x={3.6} y={6.22} width={2.35} height={0.52} rx="0.06" fill="#fde68a" stroke="#b45309" strokeWidth="0.05" />
              <text x={4.78} y={6.54} fontSize="0.17" fontWeight="700" fill="#78350f" textAnchor="middle">
                ① 윈도우시트(벤치)
              </text>
              <rect x={7.2} y={6.22} width={3.6} height={0.52} rx="0.06" fill="#fde68a" stroke="#b45309" strokeWidth="0.05" />
              <text x={9.0} y={6.54} fontSize="0.17" fontWeight="700" fill="#78350f" textAnchor="middle">
                ① 거실 운악산 윈도우시트 (하부수납)
              </text>
            </g>
          )}

          {/* Optional Fun Option 4: 1-Pyeong Dry Hinoki Finnish Sauna Booth */}
          {config.funOptions.sauna && (
            <g>
              <rect x={5.05} y={3.32} width={1.2} height={1.2} rx="0.08" fill="#fed7aa" stroke="#c2410c" strokeWidth="0.06" />
              <text x={5.65} y={3.85} fontSize="0.17" fontWeight="700" fill="#9a3412" textAnchor="middle">
                ④ 편백사우나
              </text>
              <text x={5.65} y={4.12} fontSize="0.14" fill="#c2410c" textAnchor="middle">
                (1평 건식)
              </text>
            </g>
          )}

          {/* Optional Fun Option 2: Dutch Door Badge on North Utility Exit */}
          {config.funOptions.dutchDoor && (
            <g>
              <rect x={4.0} y={-0.38} width={1.45} height={0.34} rx="0.06" fill="#dcfce7" stroke="#15803d" strokeWidth="0.04" />
              <text x={4.72} y={-0.16} fontSize="0.16" fontWeight="700" fill="#166534" textAnchor="middle">
                ② 더치도어(상하분리)
              </text>
            </g>
          )}

          {/* Optional Fun Option 3: Screen Porch (방충망 야외거실) on South 1.4m Terrace */}
          {config.funOptions.screenPorch && (
            <g>
              <rect
                x={6.45}
                y={D + 0.06}
                width={5.5}
                height={1.28}
                fill="#ecfeff"
                fillOpacity="0.45"
                stroke="#0891b2"
                strokeWidth="0.07"
                strokeDasharray="0.12 0.08"
              />
              <text x={9.2} y={D + 0.68} fontSize="0.22" fontWeight="700" fill="#0e7490" textAnchor="middle">
                ③ 방충망 스크린 포치 (모기 없는 야외 거실)
              </text>
            </g>
          )}
        </g>

        {/* Optional Attic Overlay: Folding-Ladder Storage Attic (4.5평) OR Starry Fixed-Stair Attic (5.5평) */}
        {config.atticMode === 'ladder' && (
          <g pointerEvents="none">
            <rect
              x={3.25}
              y={0.32}
              width={3.1}
              height={2.75}
              fill="#e0f2fe"
              fillOpacity="0.32"
              stroke="#0284c7"
              strokeWidth="0.09"
              strokeDasharray="0.22 0.12"
            />
            {/* Folding Attic Ladder Ceiling Hatch in Corridor */}
            <rect x={4.15} y={2.25} width={1.25} height={0.65} fill="#bae6fd" stroke="#0369a1" strokeWidth="0.07" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={`rung-${i}`}
                x1={4.3 + i * 0.23}
                y1={2.32}
                x2={4.3 + i * 0.23}
                y2={2.83}
                stroke="#0369a1"
                strokeWidth="0.04"
              />
            ))}
            <text x={4.8} y={1.1} fontSize="0.23" fontWeight="700" fill="#0369a1" textAnchor="middle">
              ★ 후면 사다리 창고 다락 (4.5평)
            </text>
            <text x={4.8} y={2.12} fontSize="0.18" fontWeight="600" fill="#0c4a6e" textAnchor="middle">
              패시브 고기밀 접이식 천장 사다리 (1층 0평 차지)
            </text>
          </g>
        )}
        {config.atticMode === 'stair' && (
          <g pointerEvents="none">
            <rect
              x={3.2}
              y={0.4}
              width={4.8}
              height={3.6}
              fill="#fef08a"
              fillOpacity="0.22"
              stroke="#ca8a04"
              strokeWidth="0.09"
              strokeDasharray="0.24 0.14"
            />
            {/* Fixed Storage Staircase along Guest/Living wall */}
            <rect x={5.65} y={3.15} width={0.7} height={2.35} fill="#fde68a" stroke="#a16207" strokeWidth="0.06" />
            {Array.from({ length: 8 }, (_, i) => (
              <line
                key={`step-${i}`}
                x1={5.65}
                y1={3.35 + i * 0.28}
                x2={6.35}
                y2={3.35 + i * 0.28}
                stroke="#a16207"
                strokeWidth="0.04"
              />
            ))}
            <text x={5.6} y={1.55} fontSize="0.26" fontWeight="700" fill="#854d0e" textAnchor="middle">
              ★ 상부 별자리 다락방 (5.5평 · 15° 경사 천창)
            </text>
          </g>
        )}

        {/* Exterior Structural Walls */}
        <g>
          {/* Thick West Privacy Wall (4-story Villa side: monolithic concrete!) */}
          <rect
            x={0}
            y={0}
            width={0.34}
            height={D}
            fill="url(#concHatch)"
            stroke="#1e293b"
            strokeWidth="0.07"
          />
          {/* Thick North Wind-Barrier Wall (with auxiliary door gap at utility room) */}
          <rect
            x={0}
            y={0}
            width={4.1}
            height={0.32}
            fill={config.structure === 'option2' ? 'url(#concHatch)' : 'url(#woodWallHatch)'}
            stroke="#1e293b"
            strokeWidth="0.07"
          />
          <rect
            x={5.2}
            y={0}
            width={W - 5.2}
            height={0.32}
            fill={config.structure === 'option2' ? 'url(#concHatch)' : 'url(#woodWallHatch)'}
            stroke="#1e293b"
            strokeWidth="0.07"
          />
          {/* East North Wall */}
          <rect
            x={W - 0.26}
            y={0}
            width={0.26}
            height={2.6}
            fill={config.structure === 'option2' ? 'url(#concHatch)' : 'url(#woodWallHatch)'}
            stroke="#1e293b"
            strokeWidth="0.06"
          />
          {/* South Large System Windows (Triple Low-E) */}
          <line x1={0.34} y1={D} x2={3.0} y2={D} stroke="#0284c7" strokeWidth="0.18" />
          <line x1={3.4} y1={D} x2={6.1} y2={D} stroke="#0284c7" strokeWidth="0.18" />
          <line x1={6.6} y1={D} x2={12.0} y2={D} stroke="#0284c7" strokeWidth="0.22" />
          {/* South-East Glass Windbreak Sunroom Glazing */}
          <line x1={12.2} y1={D} x2={W} y2={D} stroke="#0ea5e9" strokeWidth="0.18" />
          <line x1={W} y1={2.6} x2={W} y2={D} stroke="#0ea5e9" strokeWidth="0.18" />
        </g>

        {/* Architectural Interior & Exterior Doors (방문 · 무장애 슬라이딩 도어 · 중문 · 보조출입문) */}
        <g pointerEvents="none">
          {/* Helper visual: white opening break + warm wood door leaf + architectural swing/slide indicator */}
          {/* 1. 현관 외부 출입문 (East-South Ramp -> Sunroom) */}
          <line x1={12.75} y1={D} x2={13.75} y2={D} stroke="#faf9f6" strokeWidth="0.24" />
          <line x1={12.75} y1={D} x2={12.75} y2={D - 0.95} stroke="#78350f" strokeWidth="0.09" />
          <path d={`M 12.75 ${D - 0.95} A 0.95 0.95 0 0 1 13.70 ${D}`} fill="none" stroke="#92400e" strokeWidth="0.045" strokeDasharray="0.12 0.08" />

          {/* 2. 현관 중문 (Sunroom -> Living, 0mm 3연동 슬라이딩 중문) */}
          <line x1={12.2} y1={3.35} x2={12.2} y2={4.7} stroke="#faf9f6" strokeWidth="0.22" />
          <line x1={12.14} y1={3.35} x2={12.14} y2={4.15} stroke="#78350f" strokeWidth="0.09" />
          <line x1={12.26} y1={3.9} x2={12.26} y2={4.7} stroke="#78350f" strokeWidth="0.09" />
          <text x={11.88} y={4.08} fontSize="0.21" fontWeight="700" fill="#78350f" textAnchor="end">
            중문
          </text>

          {/* 2-B. 현관 -> 주방 팬트리 직결 통로문 (코스트코 장보기 동선) */}
          <line x1={12.2} y1={2.58} x2={12.2} y2={3.2} stroke="#faf9f6" strokeWidth="0.18" />
          <line x1={12.2} y1={2.58} x2={12.78} y2={2.58} stroke="#0f766e" strokeWidth="0.07" />
          <path d="M 12.78 2.58 A 0.58 0.58 0 0 1 12.2 3.16" fill="none" stroke="#0f766e" strokeWidth="0.04" strokeDasharray="0.1 0.08" />
          <text x={12.95} y={2.72} fontSize="0.16" fontWeight="700" fill="#0f766e">
            팬트리직결
          </text>

          {/* 3. 공용 화장실 문 (Living -> Public Bath, shifted north for external dry vanity) */}
          <line x1={12.2} y1={0.95} x2={12.2} y2={1.68} stroke="#faf9f6" strokeWidth="0.18" />
          <line x1={12.2} y1={0.95} x2={12.92} y2={0.95} stroke="#78350f" strokeWidth="0.08" />
          <path d="M 12.92 0.95 A 0.72 0.72 0 0 1 12.2 1.67" fill="none" stroke="#92400e" strokeWidth="0.045" strokeDasharray="0.12 0.08" />

          {/* 4. 다용도실 문 (Kitchen -> Utility) */}
          <line x1={6.4} y1={1.15} x2={6.4} y2={2.05} stroke="#faf9f6" strokeWidth="0.18" />
          <line x1={6.4} y1={1.15} x2={5.55} y2={1.15} stroke="#78350f" strokeWidth="0.08" />
          <path d="M 5.55 1.15 A 0.85 0.85 0 0 0 6.4 2.0" fill="none" stroke="#92400e" strokeWidth="0.045" strokeDasharray="0.12 0.08" />

          {/* 5. 다용도실 북측 외부 보조 출입문 (Utility -> North Garden) */}
          <line x1={4.2} y1={0.16} x2={5.1} y2={0.16} stroke="#faf9f6" strokeWidth="0.34" />
          <line x1={4.2} y1={0.16} x2={4.2} y2={-0.72} stroke="#3f6212" strokeWidth="0.09" />
          <path d="M 4.2 -0.72 A 0.88 0.88 0 0 1 5.08 0.16" fill="none" stroke="#4d7c0f" strokeWidth="0.045" strokeDasharray="0.12 0.08" />

          {/* 6. 손님방/서재 방문 (Corridor -> Guest Room, 950mm 무장애 슬라이딩 도어) */}
          <line x1={4.95} y1={3.1} x2={5.9} y2={3.1} stroke="#faf9f6" strokeWidth="0.18" />
          <line x1={4.8} y1={3.02} x2={5.75} y2={3.02} stroke="#78350f" strokeWidth="0.09" />
          <line x1={4.95} y1={3.18} x2={5.9} y2={3.18} stroke="#b45309" strokeWidth="0.04" strokeDasharray="0.14 0.1" />

          {/* 7. 안방 방문 (복도 끝에서 직진 진입, 서재와 100% 독립! z: 2.15~3.05) */}
          <line x1={3.2} y1={2.15} x2={3.2} y2={3.05} stroke="#faf9f6" strokeWidth="0.18" />
          <line x1={3.12} y1={2.12} x2={3.12} y2={3.02} stroke="#78350f" strokeWidth="0.09" />
          <line x1={3.28} y1={2.15} x2={3.28} y2={3.05} stroke="#b45309" strokeWidth="0.04" strokeDasharray="0.14 0.1" />

          {/* 8. 안방 -> 드레스룸·부부욕실 문 (슬라이딩 도어, z: 2.1) */}
          <line x1={1.0} y1={2.1} x2={1.85} y2={2.1} stroke="#faf9f6" strokeWidth="0.18" />
          <line x1={0.85} y1={2.02} x2={1.7} y2={2.02} stroke="#78350f" strokeWidth="0.08" />
        </g>

        {/* Detailed Electrical Outlets, Switches, Lighting & Foot-Lights CAD Layer (콘센트 · 스위치 · 조명 도면) */}
        {config.showElectrical && (
          <g pointerEvents="none">
            {/* Outlets (콘센트: red/blue circles with 'C' or '20A' for high-power appliances) */}
            {[
              // Master Bedroom: both sides of bed (H=55cm) + TV/dresser wall + aircon
              { x: 0.42, y: 3.15, tag: '2구' },
              { x: 2.38, y: 3.15, tag: '2구·3로' },
              { x: 2.95, y: 5.5, tag: '4구·TV' },
              { x: 0.42, y: 6.2, tag: 'AC' },
              // Dress & En-suite Bath: waterproof outlet near sink + bidet + ceiling heater/floor heating
              { x: 2.85, y: 1.55, tag: '방우' },
              { x: 2.3, y: 0.75, tag: '온풍·난방' },
              { x: 0.45, y: 1.45, tag: '스타일러' },
              // Utility / Sub-Kitchen: dedicated 20A lines for Kimchi fridge, Washer/Dryer, Sub-Induction
              { x: 3.75, y: 0.45, tag: '20A김치' },
              { x: 5.5, y: 0.45, tag: '20A세탁' },
              { x: 4.3, y: 1.35, tag: '20A보조인덕' },
              { x: 8.2, y: -0.45, tag: '보일러·태양광' },
              // Guest Room / Study: desk LAN+4-port, daybed charger
              { x: 3.45, y: 3.75, tag: '4구·LAN' },
              { x: 5.95, y: 5.4, tag: '2구' },
              // Kitchen: Induction 30A, Fridge, Countertop appliances, Dining table floor outlet
              { x: 7.1, y: 0.5, tag: '냉장고' },
              { x: 9.0, y: 0.5, tag: '30A인덕' },
              { x: 10.9, y: 0.5, tag: '밥솥·전자' },
              { x: 8.75, y: 3.0, tag: '바닥2구' },
              // Living Room: TV/LAN 4-port, Wallpad IoT hub, Aircon, Exterior waterproof outlet on terrace
              { x: 6.62, y: 5.1, tag: '4구·LAN' },
              { x: 11.98, y: 3.05, tag: '월패드·CCTV' },
              { x: 11.75, y: 4.9, tag: 'AC' },
              { x: 9.0, y: 6.95, tag: '외부방우' },
              // Public Bath: Bidet waterproof + ceiling heater/floor heating
              { x: 13.75, y: 1.25, tag: '방우' },
              { x: 13.0, y: 0.7, tag: '온풍·난방' },
              // Entry Sunroom: Master all-off switch + outdoor intercom/CCTV + exterior outlet
              { x: 12.45, y: 4.65, tag: '일괄소등' },
              { x: 13.85, y: 3.2, tag: '외부2구' },
              { x: 13.85, y: 6.72, tag: '인터폰·CCTV' },
            ].map((pt, idx) => (
              <g key={`el-${idx}`}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={0.14}
                  fill={
                    pt.tag.includes('20A') || pt.tag.includes('30A')
                      ? '#dc2626'
                      : pt.tag.includes('일괄') || pt.tag.includes('월패드') || pt.tag.includes('CCTV')
                        ? '#7c3aed'
                        : pt.tag.includes('온풍')
                          ? '#ea580c'
                          : '#2563eb'
                  }
                  stroke="#ffffff"
                  strokeWidth="0.03"
                />
                <text
                  x={pt.x}
                  y={pt.y - 0.2}
                  fontSize="0.17"
                  fontWeight="700"
                  fill={pt.tag.includes('20A') || pt.tag.includes('30A') ? '#b91c1c' : '#1e3a8a'}
                  textAnchor="middle"
                >
                  {pt.tag}
                </text>
              </g>
            ))}

            {/* Ceiling Recessed LED Lights & Night Foot-Lights (야간 풋등) */}
            {[
              { x: 1.6, y: 4.5 },
              { x: 4.8, y: 4.9 },
              { x: 8.8, y: 1.6 },
              { x: 8.8, y: 3.0 },
              { x: 8.8, y: 5.2 },
              { x: 4.8, y: 2.6 },
              { x: 13.2, y: 4.8 },
            ].map((lt, i) => (
              <g key={`lt-${i}`} opacity="0.75">
                <circle cx={lt.x} cy={lt.y} r={0.13} fill="#fef08a" stroke="#ca8a04" strokeWidth="0.04" />
                <line x1={lt.x - 0.08} y1={lt.y - 0.08} x2={lt.x + 0.08} y2={lt.y + 0.08} stroke="#ca8a04" strokeWidth="0.03" />
                <line x1={lt.x + 0.08} y1={lt.y - 0.08} x2={lt.x - 0.08} y2={lt.y + 0.08} stroke="#ca8a04" strokeWidth="0.03" />
              </g>
            ))}

            {/* Legend Box (Bottom-Left) */}
            <g transform="translate(-2.2, 7.6)">
              <rect x={0} y={0} width={5.8} height={1.45} rx={0.14} fill="#ffffff" fillOpacity="0.92" stroke="#cbd5e1" strokeWidth="0.04" />
              <circle cx={0.35} cy={0.42} r={0.11} fill="#2563eb" />
              <text x={0.6} y={0.48} fontSize="0.2" fill="#1e293b">일반 콘센트 (높이 45cm·어르신 맞춤)</text>
              <circle cx={0.35} cy={0.82} r={0.11} fill="#dc2626" />
              <text x={0.6} y={0.88} fontSize="0.2" fill="#991b1b">전용회로 (20A/30A 가전 단독배선)</text>
              <circle cx={0.35} cy={1.2} r={0.11} fill="#fef08a" stroke="#ca8a04" strokeWidth="0.03" />
              <text x={0.6} y={1.26} fontSize="0.2" fill="#854d0e">천장 매립 LED · 복도 야간 풋등</text>
            </g>
          </g>
        )}

        {/* North Skylight Projection Strip */}
        <rect
          x={3.2}
          y={0.6}
          width={8.6}
          height={0.38}
          fill="#bae6fd"
          fillOpacity="0.45"
          stroke="#0284c7"
          strokeWidth="0.05"
          strokeDasharray="0.18 0.12"
          pointerEvents="none"
        />
        <text x={8.6} y={0.88} fontSize="0.23" fill="#0369a1" textAnchor="middle" fontWeight="600" pointerEvents="none">
          상부 천창 (Skylight 자연광 벽면)
        </text>

        {/* 1.4m Deep South Cantilever Eave & Semi-Outdoor Winter Sunroom Zone */}
        <rect
          x={6.4}
          y={D}
          width={5.6}
          height={1.4}
          fill="#fef9c3"
          fillOpacity="0.28"
          stroke="#ca8a04"
          strokeWidth="0.05"
          strokeDasharray="0.18 0.12"
          pointerEvents="none"
        />
        <line
          x1={-0.35}
          y1={D + 1.4}
          x2={W + 0.35}
          y2={D + 1.4}
          stroke="#475569"
          strokeWidth="0.06"
          strokeDasharray="0.28 0.18"
        />
        <text x={11.8} y={D + 1.3} fontSize="0.22" fontWeight="700" fill="#854d0e" textAnchor="end">
          깊은 처마 1.4m · 반외부 썬룸(겨울 온실) 확장존
        </text>

        {/* Barrier-Free Zero-Threshold Route Overlay */}
        {config.showBarrierFree && (
          <g pointerEvents="none">
            <path
              d={`M 13.2 ${D + 2.0} L 13.2 4.6 L 11.4 3.8 L 6.0 2.6 L 2.2 2.6 L 2.2 3.6`}
              fill="none"
              stroke="#d97706"
              strokeWidth="0.13"
              strokeDasharray="0.26 0.14"
            />
            <circle cx={13.2} cy={4.6} r={0.16} fill="#f59e0b" />
            <circle cx={11.4} cy={3.8} r={0.16} fill="#f59e0b" />
            <circle cx={3.2} cy={2.6} r={0.16} fill="#f59e0b" />
            <text x={9.0} y={4.25} fontSize="0.26" fontWeight="700" fill="#b45309" textAnchor="middle">
              전 구간 단차 0mm 무장애 동선 (안전 손잡이 매립)
            </text>
          </g>
        )}

        {/* Room Labels */}
        {ROOMS.map((room) => (
          <g key={`label-${room.id}`} pointerEvents="none">
            <text
              x={room.x + room.w / 2}
              y={room.z + room.d / 2 - (room.id === 'corridor' ? 0.02 : 0.12)}
              fontSize={room.id === 'corridor' ? '0.24' : '0.32'}
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
            >
              {room.name}
            </text>
            <text
              x={room.x + room.w / 2}
              y={room.z + room.d / 2 + (room.id === 'corridor' ? 0.25 : 0.3)}
              fontSize="0.25"
              fill="#475569"
              textAnchor="middle"
            >
              {room.pyeong}평 ({room.sqm}㎡)
            </text>
          </g>
        ))}

        {/* Exterior Dimensions */}
        {config.showDimensions && (
          <g fill="#475569" stroke="#64748b" strokeWidth="0.04" fontSize="0.3">
            <line x1={0} y1={-0.38} x2={W} y2={-0.38} />
            <text x={10.2} y={-0.55} textAnchor="middle" stroke="none" fontWeight="600">
              14.2m (3-Bay 남향 배치)
            </text>
            <line x1={-0.65} y1={0} x2={-0.65} y2={D} />
            <text x={-0.88} y={D / 2} textAnchor="middle" stroke="none" transform={`rotate(-90 -0.88 ${D / 2})`}>
              6.8m
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

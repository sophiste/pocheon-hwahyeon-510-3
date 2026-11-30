import React, { useRef, useState } from 'react';
import {
  HOUSE_CENTER,
  HOUSE_ROTATION_DEG,
  HOUSE_SIZE,
  PYEONG_TO_SQM,
  SITE_POLYGON,
  SITE_TOTAL_PYEONG,
  computeSunPosition,
} from '../data/siteSpec';
import {
  clipPolygonByZ,
  getDynamicConversionSplitZ,
  getDynamicSiteXBoundsAtZ,
} from '../data/siteTemplates';
import { ViewerConfig } from '../types/architecture';
import { ComputedSiteGeometry, RoadSide } from '../types/project';

interface SitePlan2DProps {
  config: ViewerConfig;
  onUpdateConfig: (patch: Partial<ViewerConfig>) => void;
  onJumpToFloor?: () => void;
  siteGeometry?: ComputedSiteGeometry;
  projectMeta?: {
    name: string;
    address: string;
    hasExistingNongmak: boolean;
    roadSide: RoadSide;
  };
}

export const SitePlan2D: React.FC<SitePlan2DProps> = ({
  config,
  onUpdateConfig,
  onJumpToFloor,
  siteGeometry,
  projectMeta,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [draggingNongmak, setDraggingNongmak] = useState(false);

  const activePoly = siteGeometry?.polygon ?? SITE_POLYGON;
  const totalPyeong = siteGeometry?.totalPyeong ?? SITE_TOTAL_PYEONG;
  const activeHouseCenter = siteGeometry?.houseCenter ?? HOUSE_CENTER;
  const activeHouseRotDeg = siteGeometry?.houseRotationDeg ?? HOUSE_ROTATION_DEG;
  const hasExistingNongmak = projectMeta?.hasExistingNongmak ?? true;

  const effectiveConversionPyeong = Math.min(config.conversionPyeong, Math.max(60, totalPyeong - 20));
  const splitZ = getDynamicConversionSplitZ(activePoly, effectiveConversionPyeong);
  const [splitMinX, splitMaxX] = getDynamicSiteXBoundsAtZ(activePoly, splitZ);
  const farmPyeong = Math.max(0, Math.round((totalPyeong - effectiveConversionPyeong) * 10) / 10);
  const siteSqm = Math.round(effectiveConversionPyeong * PYEONG_TO_SQM);
  const farmSqm = Math.round(farmPyeong * PYEONG_TO_SQM);

  const sun = computeSunPosition(config.season, config.solarHour);
  const sunAzLocalRad = ((sun.azimuthDeg - config.northAngleDeg) * Math.PI) / 180;
  const sunDirX = Math.sin(sunAzLocalRad);
  const sunDirY = -Math.cos(sunAzLocalRad);

  const sitePointsStr = activePoly.map((p) => `${p.x.toFixed(1)},${p.z.toFixed(1)}`).join(' ');
  const residentialPoly = clipPolygonByZ(activePoly, splitZ, true)
    .map((p) => `${p.x.toFixed(1)},${p.z.toFixed(1)}`)
    .join(' ');
  const farmPoly = clipPolygonByZ(activePoly, splitZ, false)
    .map((p) => `${p.x.toFixed(1)},${p.z.toFixed(1)}`)
    .join(' ');

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingNongmak || !svgRef.current) return;
    const pt = svgRef.current.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svgRef.current.getScreenCTM();
    if (!ctm) return;
    const svgPt = pt.matrixTransform(ctm.inverse());
    const minZ = Math.min(...activePoly.map((p) => p.z)) + 4;
    const maxZ = Math.max(...activePoly.map((p) => p.z)) - 4;
    const clampedZ = Math.max(minZ, Math.min(maxZ, svgPt.y));
    const [minX, maxX] = getDynamicSiteXBoundsAtZ(activePoly, clampedZ);
    const clampedX = Math.max(minX + 2.5, Math.min(maxX - 2.5, svgPt.x));
    onUpdateConfig({
      nongmakPos: {
        x: Math.round(clampedX * 10) / 10,
        z: Math.round(clampedZ * 10) / 10,
      },
    });
  };

  const hw = HOUSE_SIZE.width;
  const hd = HOUSE_SIZE.depth;

  return (
    <div className="plan-canvas-wrap">
      <div className="plan-floating-badge">
        <span>
          {projectMeta?.name || '화현리 510-3 실측 배치도'} ({totalPyeong}평 · {Math.round(totalPyeong * PYEONG_TO_SQM)}㎡)
        </span>
        <span className="badge-sub">
          북측 대지 {effectiveConversionPyeong}평 ({siteSqm}㎡) · 남측 텃밭/여유 {farmPyeong}평 ({farmSqm}㎡)
        </span>
      </div>

      <svg
        ref={svgRef}
        viewBox="-29 -40 58 81"
        className="arch-svg"
        onPointerMove={handlePointerMove}
        onPointerUp={() => setDraggingNongmak(false)}
        onPointerLeave={() => setDraggingNongmak(false)}
      >
        <defs>
          <pattern id="gravelPattern" width="1.2" height="1.2" patternUnits="userSpaceOnUse">
            <rect width="1.2" height="1.2" fill="#d8d4cc" />
            <circle cx="0.3" cy="0.3" r="0.12" fill="#9c968b" />
            <circle cx="0.9" cy="0.5" r="0.1" fill="#b4aea3" />
            <circle cx="0.5" cy="0.95" r="0.11" fill="#8b857a" />
          </pattern>
          <pattern id="farmRows" width="2.2" height="1.8" patternUnits="userSpaceOnUse">
            <rect width="2.2" height="1.8" fill="#e4eadc" />
            <line x1="0" y1="0.9" x2="2.2" y2="0.9" stroke="#b9c8a8" strokeWidth="0.22" />
          </pattern>
          <pattern id="waterRipples" width="1.6" height="0.8" patternUnits="userSpaceOnUse">
            <rect width="1.6" height="0.8" fill="#b8d5df" />
            <line x1="0.2" y1="0.4" x2="1.2" y2="0.4" stroke="#8eb8c8" strokeWidth="0.09" />
          </pattern>
          <pattern id="neighborHatch" width="1.4" height="1.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="1.4" height="1.4" fill="#d9cfd0" />
            <line x1="0" y1="0" x2="0" y2="1.4" stroke="#b09195" strokeWidth="0.25" />
          </pattern>
          <marker id="arrowGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2e7d5b" />
          </marker>
          <marker id="arrowAmber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
          </marker>
        </defs>

        {/* Subtle Architectural Grid */}
        <g stroke="#e5e2dc" strokeWidth="0.06">
          {Array.from({ length: 28 }, (_, i) => {
            const x = -28 + i * 2;
            return <line key={`gx-${x}`} x1={x} y1={-38} x2={x} y2={40} />;
          })}
          {Array.from({ length: 40 }, (_, i) => {
            const y = -38 + i * 2;
            return <line key={`gy-${y}`} x1={-28} y1={y} x2={28} y2={y} />;
          })}
        </g>

        {/* North Access Road arriving into NE corner */}
        <g>
          <path d="M 6.0,-40 L 11.2,-40 L 11.2,-26.5 L 6.0,-26.5 Z" fill="#e6e4df" stroke="#b7b3aa" strokeWidth="0.16" />
          <text x="8.6" y="-33.5" fontSize="1.05" fill="#57534e" textAnchor="middle" transform="rotate(-90 8.6 -33.5)">
            북측 진입도로 (배상면주가 방면)
          </text>
        </g>

        {/* Adjacent 4-Story Building (NW) */}
        <g>
          <rect x={-23.5} y={-35.0} width={11.5} height={13.5} fill="url(#neighborHatch)" stroke="#9a5c63" strokeWidth="0.28" rx="0.3" />
          <text x={-17.7} y={-27.8} fontSize="1.25" fontWeight="700" fill="#7a373f" textAnchor="middle">
            인접 4층 건물
          </text>
          <text x={-17.7} y={-25.8} fontSize="0.95" fill="#7a373f" textAnchor="middle">
            (북서측 · 차폐 대상)
          </text>
        </g>

        {/* Adjacent Warehouse Buildings (NE) */}
        <g>
          <rect x={13.5} y={-36.5} width={7.5} height={17.5} fill="url(#neighborHatch)" stroke="#9a5c63" strokeWidth="0.22" rx="0.3" />
          <text x={17.2} y={-27.5} fontSize="1.05" fontWeight="600" fill="#7a373f" textAnchor="middle" transform="rotate(-90 17.2 -27.5)">
            인접 창고·건물 (북동측)
          </text>
        </g>

        {/* West Large White Warehouse (directly behind West fence & Nongmak — Photo 1 & Video 00:00) */}
        <g>
          <rect x={-27.5} y={-19.5} width={9.0} height={15.5} fill="url(#neighborHatch)" stroke="#9a5c63" strokeWidth="0.24" rx="0.3" />
          <text x={-23.0} y={-11.8} fontSize="1.05" fontWeight="700" fill="#7a373f" textAnchor="middle" transform="rotate(-90 -23.0 -11.8)">
            서측 대형 흰색 창고
          </text>
        </g>

        {/* East Raised Embankment (+1.8m) + Stone Retaining Wall + Elevated Neighbor Cabin (video 00:09~00:15) */}
        <g>
          <polygon points="8.6,-8.5 23.0,-8.5 25.5,20.0 15.6,20.0" fill="#ede4d5" stroke="#b48a5a" strokeWidth="0.18" strokeDasharray="0.6 0.35" />
          <rect x={15.0} y={-1.5} width={7.0} height={9.5} fill="#d6c5b3" stroke="#7c5d41" strokeWidth="0.2" rx="0.25" />
          <text x={18.5} y={3.4} fontSize="0.92" fontWeight="600" fill="#5c4028" textAnchor="middle">
            동측 목조건물
          </text>
          <text x={18.5} y={5.0} fontSize="0.78" fill="#7c5d41" textAnchor="middle">
            (절토면 +1.8m)
          </text>
          <text x={12.4} y={13.5} fontSize="0.82" fontWeight="600" fill="#92400e" textAnchor="middle" transform="rotate(78 12.4 13.5)">
            조경석 옹벽·배수로 권장
          </text>
        </g>

        {/* Southwest Natural Pine Forest Hillock (video 00:23~00:26) */}
        <g opacity="0.85">
          <ellipse cx={-10.5} cy={22.0} rx={8.5} ry={11.0} fill="#d3e3c8" stroke="#4d7c46" strokeWidth="0.18" strokeDasharray="0.7 0.4" />
          <text x={-10.5} y={22.3} fontSize="1.0" fontWeight="700" fill="#2f5d34" textAnchor="middle">
            남서측 소나무 숲 사면
          </text>
        </g>

        {/* Unaksan Ridge Framing Banner (SSE ~160.5°!) */}
        <g opacity="0.92">
          <path d="M -18 38.0 Q -2 34.0 10 36.2 T 26 33.0" fill="none" stroke="#5a7f6c" strokeWidth="0.4" strokeDasharray="0.9 0.5" />
          <text x="6" y="39.2" fontSize="1.32" fontWeight="700" fill="#2f5d47" textAnchor="middle">
            ▼ 남동향(19.5°) · 운악산 정상 정면 조망 (차경) ▼
          </text>
        </g>

        {/* South Farmland Zone & North Residential Zone */}
        <polygon points={farmPoly} fill="url(#farmRows)" stroke="none" />
        <polygon points={residentialPoly} fill="#f2efe9" stroke="none" />

        {/* Gravel Driveway from NE Entry Road along East side down to the completed Nongmak */}
        <path
          d={`M 6.0,-27.2 L 10.6,-28.7 L 9.5,-3.0 L ${config.nongmakPos.x + 2.8},${config.nongmakPos.z + 1.8} L ${config.nongmakPos.x + 2.8},${config.nongmakPos.z - 1.8} L 5.6,-5.5 L 5.6,-24.0 Z`}
          fill="url(#gravelPattern)"
          stroke="#9c9589"
          strokeWidth="0.16"
        />
        {/* 2-Car Side-by-Side Main Parking Zone (병렬 2대 · 본채 처마와 1.1m 이격, 지붕 간섭 없음!) */}
        <g>
          <g transform={`translate(6.6, -24.2) rotate(${HOUSE_ROTATION_DEG})`}>
            <rect x={-2.6} y={-2.5} width={2.6} height={5.0} fill="#e2e8f0" fillOpacity="0.86" stroke="#334155" strokeWidth="0.16" strokeDasharray="0.45 0.25" />
            <rect x={0} y={-2.5} width={2.6} height={5.0} fill="#e2e8f0" fillOpacity="0.86" stroke="#334155" strokeWidth="0.16" strokeDasharray="0.45 0.25" />
            <text x={-1.3} y={0.15} fontSize="0.72" fontWeight="700" fill="#1e293b" textAnchor="middle">
              ES300h
            </text>
            <text x={1.3} y={0.15} fontSize="0.78" fontWeight="700" fill="#1e293b" textAnchor="middle">
              포터
            </text>
          </g>
          <text x={13.5} y={-23.5} fontSize="0.82" fontWeight="700" fill="#1e293b" textAnchor="middle">
            병렬 2대 주차 (카포트)
          </text>
          <text x={13.5} y={-22.0} fontSize="0.7" fill="#475569" textAnchor="middle">
            본채 이격 1.1m · 간섭 없음
          </text>
          {/* Holiday overflow parking & U-turn note near Nongmak */}
          <text x={1.2} y={-2.5} fontSize="0.76" fontWeight="600" fill="#57534e" textAnchor="middle">
            명절 추가 주차·회차 공간 (2~3대)
          </text>
        </g>

        {/* Straight North-West Concrete Retaining Blocks + Green Mesh Fence + Grating (from real site photo 1!) */}
        <g>
          <line x1="-16.8" y1="-19.1" x2="10.5" y2="-28.8" stroke="#16a34a" strokeWidth="0.38" />
          <line x1="-16.5" y1="-18.5" x2="10.2" y2="-28.0" stroke="#78716c" strokeWidth="0.85" strokeDasharray="1.2 0.25" />
          {/* Stormwater Catch Basin Grating */}
          <rect x="-4.5" y="-22.4" width="1.4" height="1.0" fill="#4b5563" stroke="#111827" strokeWidth="0.12" transform={`rotate(${HOUSE_ROTATION_DEG} -4.5 -22.4)`} />
          <text x="-5.5" y="-24.6" fontSize="0.82" fontWeight="600" fill="#15803d" textAnchor="middle" transform={`rotate(${HOUSE_ROTATION_DEG} -5.5 -24.6)`}>
            직선 보강블록 · 초록펜스 · 우수집수정
          </text>
        </g>

        {/* Fruit trees / Pine forest backdrop along South */}
        {[
          { x: 11.2, y: 16.5, r: 1.5 },
          { x: 6.2, y: 26.5, r: 1.55 },
          { x: 10.6, y: 22.0, r: 1.35 },
          { x: -1.8, y: 13.5, r: 1.35 },
        ].map((t, idx) => (
          <g key={`tree-${idx}`}>
            <circle cx={t.x} cy={t.y} r={t.r} fill="#9fc088" fillOpacity="0.55" stroke="#5b7f48" strokeWidth="0.14" />
            <circle cx={t.x} cy={t.y} r={0.22} fill="#5b7f48" />
          </g>
        ))}

        {/* Completed Modern Grey Zinc Nongmak / 쉼터 (shown when parcel has existing Nongmak) */}
        {hasExistingNongmak && (
          <g
            className="draggable-nongmak"
            style={{ cursor: 'grab' }}
            onPointerDown={(e) => {
              e.stopPropagation();
              setDraggingNongmak(true);
            }}
            transform={`translate(${config.nongmakPos.x}, ${config.nongmakPos.z}) rotate(-22.2)`}
          >
            <rect x={-1.95} y={-4.25} width={3.9} height={8.5} fill="#94a3b8" stroke="#1e293b" strokeWidth="0.24" rx="0.15" />
            {/* Gable roof ridge line along 8.5m length */}
            <line x1={0} y1={-4.25} x2={0} y2={4.25} stroke="#334155" strokeWidth="0.14" />
            {/* Front entry indicator facing ENE road (+X local) */}
            <line x1={1.95} y1={-1.8} x2={1.95} y2={2.2} stroke="#0ea5e9" strokeWidth="0.28" />
            <polygon points="2.7,0.2 2.1,-0.25 2.1,0.65" fill="#0f172a" />
            <text x={0} y={0.2} fontSize="0.86" fontWeight="700" fill="#0f172a" textAnchor="middle" transform="rotate(-90 0 0.2)">
              완성 농막 (10평)
            </text>
            <text x={0} y={5.5} fontSize="0.74" fill="#475569" textAnchor="middle">
              서측 경계 평행 · 길쪽 정면
            </text>
          </g>
        )}

        {/* Optional Outdoor Kitchen & BBQ Pergola right beside 10-pyeong Nongmak & courtyard */}
        {config.hasOutdoorKitchen && (
          <g transform={`translate(${config.nongmakPos.x + 4.3}, ${config.nongmakPos.z - 2.2}) rotate(-22.2)`}>
            <rect
              x={-1.8}
              y={-1.35}
              width={3.6}
              height={2.7}
              fill={config.funOptions.vinePergola ? '#dcfce7' : '#fef3c7'}
              fillOpacity="0.88"
              stroke={config.funOptions.vinePergola ? '#15803d' : '#b45309'}
              strokeWidth="0.18"
              strokeDasharray="0.35 0.2"
              rx="0.15"
            />
            <rect x={-1.55} y={-1.1} width={3.1} height={0.65} fill="#cbd5e1" stroke="#475569" strokeWidth="0.08" />
            <text x={0} y={0.45} fontSize="0.76" fontWeight="700" fill={config.funOptions.vinePergola ? '#166534' : '#92400e'} textAnchor="middle">
              {config.funOptions.vinePergola ? '⑦ 포도덩굴 파고라·주방' : '외부 주방·파고라'}
            </text>
            <text x={0} y={1.15} fontSize="0.62" fill={config.funOptions.vinePergola ? '#15803d' : '#b45309'} textAnchor="middle">
              {config.funOptions.vinePergola ? '천연그늘 · 포도수확 · 바비큐' : '싱크·바비큐·김장'}
            </text>
          </g>
        )}

        {/* Optional Fun Option 5: Outdoor Fire Pit & Gamasot (야외 가마솥 + 파이어핏) */}
        {config.funOptions.firePitGamasot && (
          <g transform={`translate(${config.nongmakPos.x + 6.8}, ${config.nongmakPos.z + 1.4})`}>
            <circle cx={0} cy={0} r={1.25} fill="#ffedd5" stroke="#c2410c" strokeWidth="0.18" />
            <circle cx={0} cy={0} r={0.55} fill="#f97316" />
            <text x={0} y={2.1} fontSize="0.72" fontWeight="700" fill="#9a3412" textAnchor="middle">
              ⑤ 가마솥·화덕(불멍)
            </text>
          </g>
        )}

        {/* Optional Fun Option 6: 1,000L Roof Rainwater Harvesting Tank */}
        {config.funOptions.rainwaterTank && (
          <g transform={`translate(${HOUSE_CENTER.x - 7.8}, ${HOUSE_CENTER.z + 1.8})`}>
            <circle cx={0} cy={0} r={0.85} fill="#bae6fd" stroke="#0369a1" strokeWidth="0.18" />
            <text x={0} y={1.7} fontSize="0.68" fontWeight="700" fill="#0369a1" textAnchor="middle">
              ⑥ 빗물탱크(1톤)
            </text>
          </g>
        )}

        {/* Conversion Split Line (가분할선) */}
        <g>
          <line x1={splitMinX - 0.8} y1={splitZ} x2={splitMaxX + 0.8} y2={splitZ} stroke="#c2410c" strokeWidth="0.28" strokeDasharray="0.85 0.45" />
          <rect x={splitMaxX + 1.2} y={splitZ - 1.1} width="9.0" height="2.2" rx="0.3" fill="#fff7ed" stroke="#c2410c" strokeWidth="0.14" />
          <text x={splitMaxX + 5.7} y={splitZ + 0.35} fontSize="0.88" fontWeight="600" fill="#9a3412" textAnchor="middle">
            가분할선 ({config.conversionPyeong}평)
          </text>
        </g>

        {/* ROTATED HOUSE GROUP (dynamic center & rotation per parcel!) */}
        <g transform={`translate(${activeHouseCenter.x}, ${activeHouseCenter.z}) rotate(${activeHouseRotDeg})`}>
          {/* Local coords: x in [-hw/2, +hw/2], y in [-hd/2, +hd/2] */}
          {/* Shallow Water Basin OR Zero-Maintenance Basalt Stone Garden in front of Living Room */}
          {config.hasWaterBasin ? (
            <>
              <rect x={-hw / 2 + 5.6} y={hd / 2 + 1.3} width={6.2} height={2.6} fill="url(#waterRipples)" stroke="#4d7e91" strokeWidth="0.2" />
              <text x={-hw / 2 + 8.7} y={hd / 2 + 2.9} fontSize="0.9" fontWeight="600" fill="#1e4e61" textAnchor="middle">
                수공간 (Water Basin)
              </text>
            </>
          ) : (
            <>
              <rect x={-hw / 2 + 5.6} y={hd / 2 + 1.3} width={6.2} height={2.6} fill="#e2e0da" stroke="#78716c" strokeWidth="0.16" strokeDasharray="0.4 0.25" />
              <rect x={-hw / 2 + 6.4} y={hd / 2 + 2.2} width={1.2} height={0.7} fill="#94a3b8" rx="0.1" />
              <rect x={-hw / 2 + 8.1} y={hd / 2 + 2.2} width={1.2} height={0.7} fill="#94a3b8" rx="0.1" />
              <rect x={-hw / 2 + 9.8} y={hd / 2 + 2.2} width={1.2} height={0.7} fill="#94a3b8" rx="0.1" />
              <text x={-hw / 2 + 8.7} y={hd / 2 + 2.0} fontSize="0.78" fontWeight="600" fill="#44403c" textAnchor="middle">
                현무암 디딤석 · 자갈 정원 (물 없음)
              </text>
            </>
          )}

          {/* Zero-step Terrace & East Ramp */}
          <rect x={-hw / 2} y={hd / 2} width={hw} height={1.3} fill="#d9d4cb" stroke="#8a847a" strokeWidth="0.14" />
          <rect
            x={hw / 2}
            y={-hd / 2 + 3.6}
            width={2.5}
            height={2.3}
            fill={config.showBarrierFree ? '#fde68a' : '#d6d3cd'}
            stroke={config.showBarrierFree ? '#d97706' : '#78716c'}
            strokeWidth="0.18"
          />
          <text x={hw / 2 + 1.25} y={-hd / 2 + 5.0} fontSize="0.72" fontWeight="700" fill="#78350f" textAnchor="middle">
            램프
          </text>

          {/* Main House Footprint */}
          <g className="clickable-house" style={{ cursor: 'pointer' }} onClick={onJumpToFloor}>
            <rect x={-hw / 2 - 0.35} y={-hd / 2 - 0.35} width={hw + 0.7} height={hd + 1.5} fill="none" stroke="#52525b" strokeWidth="0.15" strokeDasharray="0.45 0.3" />
            <rect
              x={-hw / 2}
              y={-hd / 2}
              width={hw}
              height={hd}
              fill={config.structure === 'option2' ? '#b8bcc0' : '#d6cdc0'}
              stroke="#1f2937"
              strokeWidth="0.32"
            />
            {/* Thick North & West Privacy Walls */}
            <rect x={-hw / 2} y={-hd / 2} width={hw} height={0.55} fill="#374151" />
            <rect x={-hw / 2} y={-hd / 2} width={0.55} height={hd} fill="#374151" />
            {/* Skylight */}
            <rect x={-hw / 2 + 3.2} y={-hd / 2 + 1.0} width={8.6} height={0.42} fill="#e0f2fe" stroke="#0284c7" strokeWidth="0.1" />
            {config.hasAttic && (
              <rect
                x={-hw / 2 + 3.2}
                y={-hd / 2 + 0.5}
                width={4.8}
                height={3.6}
                fill="#fef08a"
                fillOpacity="0.35"
                stroke="#ca8a04"
                strokeWidth="0.18"
                strokeDasharray="0.4 0.25"
              />
            )}
            <rect x={hw / 2 - 2.0} y={-hd / 2 + 2.5} width={2.0} height={4.3} fill="#bae6fd" fillOpacity="0.6" stroke="#0369a1" strokeWidth="0.16" />

            <text x={-0.6} y={0.1} fontSize="1.15" fontWeight="700" fill="#111827" textAnchor="middle">
              본채 (남동향 29.2평{config.hasAttic ? '+다락' : ''})
            </text>
            <text x={-0.6} y={1.45} fontSize="0.8" fill="#374151" textAnchor="middle">
              뒤쪽 직선 경계 평행 정렬 (-19.5°)
            </text>
            <text x={-0.6} y={2.55} fontSize="0.7" fill="#1d4ed8" textAnchor="middle">
              클릭하여 평면도 보기 →
            </text>
          </g>

          {/* Sightlines & Privacy Shielding (aligned with rotated house!) */}
          {config.showSightlines && (
            <g pointerEvents="none">
              <polygon
                points={`${-hw / 2 + 8.7},${hd / 2} ${-hw / 2 - 1.5},${hd / 2 + 44} ${hw / 2 + 8.0},${hd / 2 + 44}`}
                fill="#10b981"
                fillOpacity="0.11"
                stroke="#059669"
                strokeWidth="0.16"
                strokeDasharray="0.6 0.4"
              />
              <line
                x1={-hw / 2 + 8.7}
                y1={hd / 2 + 0.2}
                x2={-hw / 2 + 8.7}
                y2={hd / 2 + 38}
                stroke="#059669"
                strokeWidth="0.32"
                markerEnd="url(#arrowGreen)"
              />
              <path
                d={`M ${-hw / 2 - 0.7},${hd / 2 + 0.4} L ${-hw / 2 - 0.7},${-hd / 2 - 0.7} L ${hw / 2 + 0.4},${-hd / 2 - 0.7}`}
                fill="none"
                stroke="#dc2626"
                strokeWidth="0.42"
              />
            </g>
          )}
        </g>

        {/* Exact Cadastral Site Boundary Polygon */}
        <polygon points={sitePointsStr} fill="none" stroke="#1d4ed8" strokeWidth="0.42" />

        {/* Zone Labels */}
        <text x={3.8} y={6.5} fontSize="1.15" fontWeight="700" fill="#365314" textAnchor="middle">
          남측 농지 유지 구역 ({farmPyeong}평 · 텃밭/유실수)
        </text>

        {/* Sun Ray Indicator */}
        {config.showSunRay && !config.nightMode && sun.altitudeDeg > 2 && (
          <g>
            <line
              x1={HOUSE_CENTER.x + sunDirX * 16}
              y1={HOUSE_CENTER.z + sunDirY * 16}
              x2={HOUSE_CENTER.x + sunDirX * 8}
              y2={HOUSE_CENTER.z + sunDirY * 8}
              stroke="#d97706"
              strokeWidth="0.35"
              markerEnd="url(#arrowAmber)"
            />
            <circle cx={HOUSE_CENTER.x + sunDirX * 16.8} cy={HOUSE_CENTER.z + sunDirY * 16.8} r="1.05" fill="#fbbf24" stroke="#d97706" strokeWidth="0.2" />
          </g>
        )}

        {/* Rotatable Compass Rose */}
        <g transform={`translate(-24.0, -34.5) rotate(${config.northAngleDeg})`}>
          <circle cx="0" cy="0" r="2.7" fill="#ffffff" fillOpacity="0.92" stroke="#334155" strokeWidth="0.18" />
          <polygon points="0,-2.1 0.55,0.2 0,-0.25 -0.55,0.2" fill="#dc2626" />
          <polygon points="0,2.1 0.55,-0.2 0,0.25 -0.55,-0.2" fill="#94a3b8" />
          <text x="0" y="-2.9" fontSize="1.15" fontWeight="700" fill="#dc2626" textAnchor="middle">
            N
          </text>
        </g>
      </svg>
    </div>
  );
};

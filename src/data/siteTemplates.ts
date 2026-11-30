import { SitePoint } from '../types/architecture';
import { ComputedSiteGeometry, RoadSide, SiteProject, SiteShapeType } from '../types/project';
import {
  HOUSE_CENTER,
  HOUSE_ROTATION_DEG,
  HOUSE_ROTATION_RAD,
  PYEONG_TO_SQM,
  SITE_POLYGON,
  SITE_TOTAL_PYEONG,
} from './siteSpec';

export const REGION_PRESETS: { label: string; latitude: number; frostNote: string }[] = [
  { label: '경기도 포천 · 북부 (중부1지역)', latitude: 37.88, frostNote: '영하 15℃ · 동결심도 1.2m' },
  { label: '경기도 양평 · 여주 · 용인', latitude: 37.49, frostNote: '중부2지역 · 동결심도 1.0m' },
  { label: '강원도 춘천 · 홍천 · 평창', latitude: 37.75, frostNote: '중부1지역 · 폭설/고단열 필수' },
  { label: '충청도 천안 · 충주 · 세종', latitude: 36.65, frostNote: '중부2지역 · 일조량 우수' },
  { label: '경상도 대구 · 경주 · 남해', latitude: 35.85, frostNote: '남부지역 · 여름 차양 중요' },
  { label: '전라도 전주 · 담양 · 여수', latitude: 35.55, frostNote: '남부지역 · 습기/통풍 중요' },
  { label: '제주도 애월 · 서귀포', latitude: 33.45, frostNote: '제주 · 강풍/방습/현무암 특화' },
];

export const SITE_SHAPE_OPTIONS: { id: SiteShapeType; label: string; desc: string }[] = [
  { id: 'rectangle', label: '정형 직사각 대지', desc: '가장 흔한 남북/동서 직사각형 전원주택지' },
  { id: 'wide', label: '가로형 남향 대지', desc: '남쪽 정면이 넓은 3-Bay·4-Bay 최적화 필지' },
  { id: 'trapezoid', label: '사다리꼴 대지', desc: '앞쪽(남측)이 좁고 뒤쪽(북측)이 넓은 지형' },
  { id: 'lshape', label: '코너·자루형 대지', desc: '진입로가 한쪽 코너로 붙은 시골 농지 필지' },
  { id: 'hwahyeon510', label: '포천 화현리 510-3 실측', desc: '실제 지적도 6각 폴리곤 (300평 기본 모델)' },
];

export const ROAD_SIDE_OPTIONS: { id: RoadSide; label: string }[] = [
  { id: 'north', label: '북측 진입 (남향 정원)' },
  { id: 'south', label: '남측 진입 (도로 앞마당)' },
  { id: 'east', label: '동측 진입' },
  { id: 'west', label: '서측 진입' },
];

function shoelaceArea(pts: SitePoint[]): number {
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sum += a.x * b.z - b.x * a.z;
  }
  return Math.abs(sum) / 2;
}

function scalePolygonToArea(basePts: SitePoint[], targetSqm: number): SitePoint[] {
  const baseArea = shoelaceArea(basePts);
  if (baseArea <= 0) return basePts;
  const k = Math.sqrt(targetSqm / baseArea);
  return basePts.map((p) => ({
    x: Number((p.x * k).toFixed(2)),
    z: Number((p.z * k).toFixed(2)),
  }));
}

/**
 * Computes exact polygon & optimal house placement for any user-created parcel.
 * Preserves the exact surveyed 포천 화현리 510-3 geometry when siteShape === 'hwahyeon510' and totalPyeong === 300.
 */
export function computeDynamicSite(project: Pick<SiteProject, 'siteShape' | 'totalPyeong'>): ComputedSiteGeometry {
  const totalPyeong = Math.max(80, Math.min(600, project.totalPyeong || 300));
  const totalSqm = Number((totalPyeong * PYEONG_TO_SQM).toFixed(1));

  if (project.siteShape === 'hwahyeon510' && Math.abs(totalPyeong - SITE_TOTAL_PYEONG) < 1) {
    return {
      polygon: SITE_POLYGON,
      totalPyeong: SITE_TOTAL_PYEONG,
      totalSqm: Number((SITE_TOTAL_PYEONG * PYEONG_TO_SQM).toFixed(1)),
      houseCenter: HOUSE_CENTER,
      houseRotationDeg: HOUSE_ROTATION_DEG,
      houseRotationRad: HOUSE_ROTATION_RAD,
      isHwahyeonDefault: true,
    };
  }

  let unitPoly: SitePoint[];
  switch (project.siteShape) {
    case 'hwahyeon510':
      unitPoly = SITE_POLYGON;
      break;
    case 'wide':
      // Wide East-West rectangular parcel (aspect 1.45 : 1)
      unitPoly = [
        { x: -18, z: -12.5 },
        { x: 18, z: -12.5 },
        { x: 18, z: 12.5 },
        { x: -18, z: 12.5 },
      ];
      break;
    case 'trapezoid':
      // Wider North back edge, narrower South view edge
      unitPoly = [
        { x: -15.5, z: -18 },
        { x: 15.5, z: -18 },
        { x: 10.5, z: 18 },
        { x: -10.5, z: 18 },
      ];
      break;
    case 'lshape':
      // Corner/flag-lot rural parcel with NE access notch
      unitPoly = [
        { x: -14, z: -16 },
        { x: 6, z: -16 },
        { x: 6, z: -9 },
        { x: 15, z: -9 },
        { x: 15, z: 16 },
        { x: -14, z: 16 },
      ];
      break;
    case 'rectangle':
    default:
      // Classic N-S rectangular country lot (aspect 1 : 1.35)
      unitPoly = [
        { x: -13.5, z: -18.2 },
        { x: 13.5, z: -18.2 },
        { x: 13.5, z: 18.2 },
        { x: -13.5, z: 18.2 },
      ];
      break;
  }

  const polygon = scalePolygonToArea(unitPoly, totalSqm);
  const minZ = Math.min(...polygon.map((p) => p.z));
  const maxZ = Math.max(...polygon.map((p) => p.z));
  const houseCenterZ = Math.min(0, minZ + 6.8);
  const houseCenter =
    project.siteShape === 'hwahyeon510'
      ? {
          x: Number((HOUSE_CENTER.x * Math.sqrt(totalPyeong / SITE_TOTAL_PYEONG)).toFixed(2)),
          z: Number((HOUSE_CENTER.z * Math.sqrt(totalPyeong / SITE_TOTAL_PYEONG)).toFixed(2)),
        }
      : {
          x: project.siteShape === 'lshape' ? -3.2 : 0,
          z: Number(Math.max(minZ + 5.5, Math.min(maxZ - 8, houseCenterZ)).toFixed(2)),
        };

  const rotDeg = project.siteShape === 'hwahyeon510' ? HOUSE_ROTATION_DEG : 0;

  return {
    polygon,
    totalPyeong,
    totalSqm,
    houseCenter,
    houseRotationDeg: rotDeg,
    houseRotationRad: (rotDeg * Math.PI) / 180,
    isHwahyeonDefault: false,
  };
}

export function clipPolygonByZ(polygon: SitePoint[], splitZ: number, keepNorth: boolean): SitePoint[] {
  const inside = (p: SitePoint) => (keepNorth ? p.z <= splitZ : p.z >= splitZ);
  const out: SitePoint[] = [];
  const n = polygon.length;
  for (let i = 0; i < n; i++) {
    const a = polygon[i];
    const b = polygon[(i + 1) % n];
    const aIn = inside(a);
    const bIn = inside(b);
    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const t = (splitZ - a.z) / (b.z - a.z);
      out.push({ x: a.x + (b.x - a.x) * t, z: splitZ });
    } else if (!aIn && bIn) {
      const t = (splitZ - a.z) / (b.z - a.z);
      out.push({ x: a.x + (b.x - a.x) * t, z: splitZ });
      out.push(b);
    }
  }
  return out;
}

export function getDynamicConversionSplitZ(polygon: SitePoint[], conversionPyeong: number): number {
  const targetSqm = conversionPyeong * PYEONG_TO_SQM;
  let lo = Math.min(...polygon.map((p) => p.z));
  let hi = Math.max(...polygon.map((p) => p.z));
  for (let iter = 0; iter < 28; iter++) {
    const mid = (lo + hi) / 2;
    const area = shoelaceArea(clipPolygonByZ(polygon, mid, true));
    if (area < targetSqm) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) / 2;
}

export function getDynamicSiteXBoundsAtZ(polygon: SitePoint[], z: number): [number, number] {
  const xs: number[] = [];
  const n = polygon.length;
  for (let i = 0; i < n; i++) {
    const a = polygon[i];
    const b = polygon[(i + 1) % n];
    if ((a.z <= z && b.z >= z) || (b.z <= z && a.z >= z)) {
      if (Math.abs(b.z - a.z) < 1e-6) {
        xs.push(a.x, b.x);
      } else {
        const t = (z - a.z) / (b.z - a.z);
        xs.push(a.x + (b.x - a.x) * t);
      }
    }
  }
  if (xs.length === 0) return [-10, 10];
  return [Math.min(...xs), Math.max(...xs)];
}

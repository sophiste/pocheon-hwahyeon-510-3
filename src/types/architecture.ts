export type StructuralOption = 'option1' | 'option2' | 'option3';

export type ArchitectureStyle =
  | 'ando'
  | 'hanokModern'
  | 'passiveShed'
  | 'geniusPavilion'
  | 'yooCourtyard'
  | 'localApt';

export type EcoHeatingOption = 'boiler' | 'geothermal' | 'solarHybrid';

export type AtticMode = 'none' | 'ladder' | 'stair';

export interface FunOptions {
  /** 1. 창가 붙박이 윈도우 시트 (거실/서재 운악산 창가 벤치 + 하부 수납) */
  windowSeat: boolean;
  /** 2. 다용도실 뒷문 상하 분리 더치 도어 */
  dutchDoor: boolean;
  /** 3. 거실 앞 1.4m 처마 롤 방충망 스크린 포치 */
  screenPorch: boolean;
  /** 4. 1평 건식 편백(히노끼) 핀란드/원적외선 사우나 부스 (장모님 픽) */
  sauna: boolean;
  /** 5. 야외 가마솥 + 파이어핏(화덕) */
  firePitGamasot: boolean;
  /** 6. 지붕 처마 직결 1,000L 빗물 저장 탱크 */
  rainwaterTank: boolean;
  /** 7. 야외 주방 포도·등나무 덩굴 파고라 */
  vinePergola: boolean;
}

export type ViewMode = '3d' | 'site' | 'floor' | 'split' | 'budget';

export type BudgetGrade = 'economy' | 'standard' | 'premium';

export type SeasonPreset = 'summer' | 'equinox' | 'winter';

export type CameraPreset =
  | 'hero'
  | 'entry'
  | 'garden'
  | 'top'
  | 'eastWall'
  | 'livingView'
  | 'masterView'
  | 'kitchenView'
  | 'attic';

export interface ViewerConfig {
  /** True North rotation in degrees (0 = North is up/-Z, clockwise positive) */
  northAngleDeg: number;
  /** Architectural roof & style comparison for family decision-making */
  archStyle: ArchitectureStyle;
  /** Structural & exterior finish option */
  structure: StructuralOption;
  /** Eco-friendly heating system option */
  ecoHeating: EcoHeatingOption;
  /** Building plot conversion area in pyeong (120 ~ 150) */
  conversionPyeong: number;
  /** Neighbor 4-story villa placement side */
  neighborSide: 'east' | 'northeast' | 'north' | 'west';
  /** Existing 10-pyeong nongmak position */
  nongmakPos: { x: number; z: number };
  /** Sun simulation controls */
  season: SeasonPreset;
  solarHour: number; // 6.0 to 19.0
  /** Night starry sky mode */
  nightMode: boolean;
  /** Optional attic mode: none | ladder (4.5평 folding-ladder storage) | stair (5.5평 starry-sky attic) */
  atticMode: AtticMode;
  /** Derived convenience flag (true when atticMode !== 'none') */
  hasAttic: boolean;
  /** Optional Outdoor Kitchen & BBQ Pergola between house and 10-pyeong nongmak */
  hasOutdoorKitchen: boolean;
  /** Optional reflective water basin (default false: replaced by zero-maintenance basalt stone garden) */
  hasWaterBasin: boolean;
  /** Window glazing style: 'framed' (insulated waist-wall + glare-free framed windows) vs 'full' (floor-to-ceiling) */
  windowStyle: 'framed' | 'full';
  /** 7 selectable global rural house fun & practical add-on options */
  funOptions: FunOptions;
  /** Visibility & inspection toggles */
  showRoof: boolean;
  showSightlines: boolean;
  showBarrierFree: boolean;
  showElectrical: boolean;
  showDimensions: boolean;
  showSunRay: boolean;
  selectedRoomId: string | null;
}

export interface RoomSpec {
  id: string;
  name: string;
  englishName: string;
  pyeong: number;
  sqm: number;
  /** Bounds in house-local coordinates (meters): x in [0, 14.2], z in [0, 6.8] */
  x: number;
  z: number;
  w: number;
  d: number;
  category: 'living' | 'private' | 'service' | 'entry' | 'bath' | 'corridor';
  color: string;
  floorMaterial: string;
  features: string[];
  barrierFreeNote: string;
}

export interface SitePoint {
  x: number;
  z: number;
}

export type StructuralOption = 'option1' | 'option2';

export type ViewMode = '3d' | 'site' | 'floor' | 'split' | 'budget';

export type BudgetGrade = 'economy' | 'standard' | 'premium';

export type SeasonPreset = 'summer' | 'equinox' | 'winter';

export type CameraPreset =
  | 'hero'
  | 'entry'
  | 'garden'
  | 'top'
  | 'eastWall'
  | 'interior'
  | 'attic';

export interface ViewerConfig {
  /** True North rotation in degrees (0 = North is up/-Z, clockwise positive) */
  northAngleDeg: number;
  /** Structural & exterior finish option */
  structure: StructuralOption;
  /** Building plot conversion area in pyeong (120 ~ 150) */
  conversionPyeong: number;
  /** Neighbor 4-story villa placement side (default: east = right side) */
  neighborSide: 'east' | 'northeast' | 'north' | 'west';
  /** Existing nongmak (농막) position in the North farmland zone */
  nongmakPos: { x: number; z: number };
  /** Sun simulation controls */
  season: SeasonPreset;
  solarHour: number; // 6.0 to 19.0
  /** Night starry sky mode */
  nightMode: boolean;
  /** Optional 5.5평 starry-sky attic (별자리 다락방) */
  hasAttic: boolean;
  /** Visibility & inspection toggles */
  showRoof: boolean;
  showSightlines: boolean;
  showBarrierFree: boolean;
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

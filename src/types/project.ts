import { BudgetToggleState } from '../data/budgetSpec';
import { SitePoint, ViewerConfig } from './architecture';

export type SiteShapeType = 'hwahyeon510' | 'rectangle' | 'trapezoid' | 'wide' | 'lshape';

export type RoadSide = 'north' | 'south' | 'east' | 'west';

export interface SiteProject {
  id: string;
  name: string;
  address: string;
  region: string;
  latitude: number;
  totalPyeong: number;
  siteShape: SiteShapeType;
  roadSide: RoadSide;
  hasExistingNongmak: boolean;
  config: ViewerConfig;
  budgetState: BudgetToggleState;
  updatedAt: string;
  isDefault?: boolean;
}

export interface ComputedSiteGeometry {
  polygon: SitePoint[];
  totalPyeong: number;
  totalSqm: number;
  houseCenter: { x: number; z: number };
  houseRotationDeg: number;
  houseRotationRad: number;
  isHwahyeonDefault: boolean;
}

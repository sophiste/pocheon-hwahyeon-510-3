import {
  ArchitectureStyle,
  BudgetGrade,
  EcoHeatingOption,
  StructuralOption,
} from '../types/architecture';
import {
  ARCH_STYLE_SPECS,
  ECO_HEATING_SPECS,
  PYEONG_TO_SQM,
  SITE_TOTAL_PYEONG,
} from './siteSpec';

export interface BudgetItem {
  id: string;
  category: 'structure' | 'permit' | 'civil' | 'option' | 'tax';
  name: string;
  unitNote: string;
  /** Cost in 만원 (10,000 KRW) */
  amountMan: number;
  enabled: boolean;
  optional: boolean;
  linkedTo?: 'attic' | 'outdoorKitchen';
  tip?: string;
}

export interface BudgetToggleState {
  eastRetainingWall: boolean;
  carport2Car: boolean;
  waterBasin: boolean;
  barrierFreePkg: boolean;
  tripleLowEUpgrade: boolean;
  sunroomGlazing: boolean;
  landscapeFence: boolean;
  grade: BudgetGrade;
  contingencyPct: number; // 0 ~ 15%
}

export const INITIAL_BUDGET_STATE: BudgetToggleState = {
  eastRetainingWall: true,
  carport2Car: true,
  waterBasin: true,
  barrierFreePkg: true,
  tripleLowEUpgrade: true,
  sunroomGlazing: true,
  landscapeFence: true,
  grade: 'standard',
  contingencyPct: 7,
};

const GRADE_MULT: Record<BudgetGrade, number> = {
  economy: 0.9,
  standard: 1.0,
  premium: 1.14,
};

export const HOUSE_PYEONG = 29.2;

export function calculateBudget(
  structure: StructuralOption,
  conversionPyeong: number,
  hasAttic: boolean,
  b: BudgetToggleState,
  archStyle: ArchitectureStyle = 'ando',
  ecoHeating: EcoHeatingOption = 'solarHybrid',
  hasOutdoorKitchen = true
): {
  items: BudgetItem[];
  totalMan: number;
  subtotalConstructionMan: number;
  taxAndPermitMan: number;
  contingencyMan: number;
  farmlandTaxSavedMan: number;
  option1TotalMan: number;
  option2TotalMan: number;
} {
  const m = GRADE_MULT[b.grade];

  // Base cost per pyeong (만원)
  const basePerPyeong = structure === 'option1' ? 810 : 1050;
  const styleDelta = ARCH_STYLE_SPECS[archStyle].costDeltaMan;
  const mainHouseMan = Math.round(HOUSE_PYEONG * basePerPyeong * m) + styleDelta;
  const ecoSpec = ECO_HEATING_SPECS[ecoHeating];

  // Farmland conversion fee (농지보전부담금): approx 2.4만원/㎡ (포천 화현면 전 공시지가 30% 추정치)
  const conversionSqm = conversionPyeong * PYEONG_TO_SQM;
  const fullSqm = SITE_TOTAL_PYEONG * PYEONG_TO_SQM;
  const feePerSqmMan = 2.4;
  const farmlandFeeMan = Math.round(conversionSqm * feePerSqmMan);
  const farmlandTaxSavedMan = Math.round((fullSqm - conversionSqm) * feePerSqmMan);

  const atticCostMan = Math.round((structure === 'option1' ? 2600 : 3900) * m);

  const items: BudgetItem[] = [
    // 1. 본채 골조·마감
    {
      id: 'main-house',
      category: 'structure',
      name:
        structure === 'option1'
          ? '본채 신축 공사 (1안: 경량목구조 + 콘크리트 포인트)'
          : '본채 신축 공사 (2안: RC 제치장 노출 콘크리트 + 실내 원목)',
      unitNote: `${HOUSE_PYEONG}평 × 평당 약 ${Math.round(basePerPyeong * m).toLocaleString()}만 원 (${ARCH_STYLE_SPECS[archStyle].shortLabel} 지붕 반영 ${styleDelta === 0 ? '기준' : `${styleDelta.toLocaleString()}만`})`,
      amountMan: mainHouseMan,
      enabled: true,
      optional: false,
      tip: ARCH_STYLE_SPECS[archStyle].rainSnowRating,
    },
    {
      id: 'eco-heating',
      category: 'option',
      name: `친환경 난방 시스템: ${ecoSpec.label}`,
      unitNote: `포천 한파 예상 난방비: ${ecoSpec.winterMonthlyBill}`,
      amountMan: ecoSpec.costDeltaMan,
      enabled: ecoSpec.costDeltaMan > 0,
      optional: false,
      tip: ecoSpec.summary,
    },
    {
      id: 'attic-stargazing',
      category: 'option',
      name: '별자리 다락방 (+5.5평) + 15° 경사 3중 천창·고정 수납계단',
      unitNote: '전동 암막 블라인드 + 단열 슬라이딩 출입문 포함',
      amountMan: atticCostMan,
      enabled: hasAttic,
      optional: true,
      linkedTo: 'attic',
      tip: '건축법상 바닥면적 미산입 (취득세·건폐율 증가 없음)',
    },
    // 2. 특화 디자인·단열·무장애 옵션
    {
      id: 'triple-lowe',
      category: 'option',
      name: '포천 한파(-15℃) 대응 3중 로이 시스템 창호 업그레이드',
      unitNote: '남향 대형 차경 픽스창 + 북측 상부 천창(Skylight)',
      amountMan: Math.round(1200 * m),
      enabled: b.tripleLowEUpgrade,
      optional: true,
      tip: '영하 15도 혹한기 난방비 절감 및 결로 방지 핵심 항목',
    },
    {
      id: 'sunroom-glazing',
      category: 'option',
      name: '현관 유리 방풍실(전실/썬룸) 이중 시스템 샷시',
      unitNote: '약 2.1평 겨울철 외풍 차단 + 미니 온실 겸용',
      amountMan: Math.round(550 * m),
      enabled: b.sunroomGlazing,
      optional: true,
    },
    {
      id: 'barrier-free',
      category: 'option',
      name: '70대 어르신 무장애(Barrier-Free) 특화 패키지',
      unitNote: '전 구간 0mm 매립 레일·1:12 콘크리트 경사로·안전 손잡이·야간 풋등',
      amountMan: Math.round(650 * m),
      enabled: b.barrierFreePkg,
      optional: true,
      tip: '거실-테라스-욕실 문턱 0mm 및 미끄럼 방지 포세린 타일 포함',
    },
    {
      id: 'water-basin',
      category: 'option',
      name: '안도 다다오 얕은 수공간(Water Basin) + 방수·순환펌프',
      unitNote: '거실 창 앞 6.2m × 2.6m 수면 반사 연못 + 남측 외부 테라스',
      amountMan: Math.round(850 * m),
      enabled: b.waterBasin,
      optional: true,
      tip: '동절기 배수 밸브(동파 방지) 및 저소음 여과 순환 포함',
    },
    // 3. 현장 토목·외부 공종
    {
      id: 'east-retaining',
      category: 'civil',
      name: '동측 절토면(+1.8m) 조경석 옹벽 + 빗물 배수로(측구)',
      unitNote: '현장 360° 영상 확인 필수 보강 공종 (약 30m 구간)',
      amountMan: Math.round(1250 * m),
      enabled: b.eastRetainingWall,
      optional: true,
      tip: '장마철 황토 사면 토사 유실 및 습기 유입 원천 차단',
    },
    {
      id: 'carport-2car',
      category: 'civil',
      name: '병렬 2대 주차장 콘크리트 패드 + 스틸 카포트 지붕',
      unitNote: 'ES300h + 포터 2대 동시 주차 (5.2m × 5.0m)',
      amountMan: Math.round(850 * m),
      enabled: b.carport2Car,
      optional: true,
      tip: '포천 겨울 폭설·서리 대응 및 현관 램프 최단 동선',
    },
    {
      id: 'outdoor-kitchen',
      category: 'civil',
      name: '외부 주방 (스테인리스 싱크·동파방지 부동전) + 바비큐 파고라',
      unitNote: '본채-10평 농막 사이 중정 배치 (김장·텃밭 세척·가족 바비큐 겸용)',
      amountMan: Math.round(450 * m),
      enabled: hasOutdoorKitchen,
      optional: true,
      linkedTo: 'outdoorKitchen',
      tip: '포천 영하 15℃ 대비 지하 퇴수 밸브(부동전) 시공 필수',
    },
    {
      id: 'landscape-fence',
      category: 'civil',
      name: '외부 조경·잔디 마당·동측 차폐 식재·야외 수전',
      unitNote: '기존 쇄석길·보강블록·10평 농막 존치 연계 정리',
      amountMan: Math.round(750 * m),
      enabled: b.landscapeFence,
      optional: true,
    },
    // 4. 인허가·설계·기반 인입
    {
      id: 'design-permit',
      category: 'permit',
      name: '건축 설계·인허가·감리비',
      unitNote: '단층 29.2평 실시설계 + 건축신고/허가 + 사용승인',
      amountMan: Math.round(1750 * (b.grade === 'premium' ? 1.15 : 1.0)),
      enabled: true,
      optional: false,
    },
    {
      id: 'survey-split',
      category: 'permit',
      name: '토목 측량·가분할·개발행위허가비',
      unitNote: `300평 중 대지 ${conversionPyeong}평 가분할 측량 (10평 농막 존치 협의)`,
      amountMan: 600,
      enabled: true,
      optional: false,
    },
    {
      id: 'farmland-fee',
      category: 'permit',
      name: '농지보전부담금 (대지 전용 면적 비례)',
      unitNote: `${conversionPyeong}평 (${Math.round(conversionSqm)}㎡) 전용 기준 · 전체 전용 대비 약 ${farmlandTaxSavedMan.toLocaleString()}만 원 절감`,
      amountMan: farmlandFeeMan,
      enabled: true,
      optional: false,
      tip: '개별공시지가 30% 적용 (포천 화현면 추정치, 실제 고지서 기준 변동)',
    },
    {
      id: 'utilities',
      category: 'permit',
      name: '상수도/지하수 · 정화조 · 전기/통신 인입비',
      unitNote: '단독주택 기반시설 인입 및 보일러 연료탱크(LPG/기름)',
      amountMan: 1050,
      enabled: true,
      optional: false,
    },
  ];

  const activeConstruction = items
    .filter((i) => i.enabled && (i.category === 'structure' || i.category === 'option' || i.category === 'civil'))
    .reduce((acc, i) => acc + i.amountMan, 0);

  const activePermit = items
    .filter((i) => i.enabled && i.category === 'permit')
    .reduce((acc, i) => acc + i.amountMan, 0);

  // Acquisition tax + registration (~3.16% of construction cost)
  const acquisitionTaxMan = Math.round(activeConstruction * 0.0316);
  items.push({
    id: 'acq-tax',
    category: 'tax',
    name: '취득세 및 소유권 보존등기 제비용 (약 3.16%)',
    unitNote: '신축 주택 과세표준 기준 추정',
    amountMan: acquisitionTaxMan,
    enabled: true,
    optional: false,
  });

  const contingencyMan = Math.round((activeConstruction * b.contingencyPct) / 100);
  if (b.contingencyPct > 0) {
    items.push({
      id: 'contingency',
      category: 'tax',
      name: `예비비 (공사비의 ${b.contingencyPct}%)`,
      unitNote: '지반·자재 단가 변동 및 현장 추가 공종 대비',
      amountMan: contingencyMan,
      enabled: true,
      optional: false,
    });
  }

  const totalMan = activeConstruction + activePermit + acquisitionTaxMan + contingencyMan;

  // Compute comparison total for the other structural option
  const otherDiff =
    (structure === 'option1' ? 1 : -1) *
    (Math.round(HOUSE_PYEONG * (1050 - 810) * m) + (hasAttic ? Math.round(1300 * m) : 0));
  const otherTotal = Math.round(totalMan + otherDiff * (1 + 0.0316 + b.contingencyPct / 100));

  return {
    items,
    totalMan,
    subtotalConstructionMan: activeConstruction,
    taxAndPermitMan: activePermit + acquisitionTaxMan,
    contingencyMan,
    farmlandTaxSavedMan,
    option1TotalMan: structure === 'option1' ? totalMan : otherTotal,
    option2TotalMan: structure === 'option2' ? totalMan : otherTotal,
  };
}

export function formatKrwMan(man: number): string {
  const eok = Math.floor(man / 10000);
  const rem = Math.round(man % 10000);
  if (eok === 0) return `${rem.toLocaleString()}만 원`;
  if (rem === 0) return `${eok}억 원`;
  return `${eok}억 ${rem.toLocaleString()}만 원`;
}

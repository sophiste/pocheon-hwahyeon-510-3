import {
  ArchitectureStyle,
  AtticMode,
  BudgetGrade,
  EcoHeatingOption,
  FunOptions,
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
  category: 'structure' | 'interior' | 'option' | 'civil' | 'permit' | 'tax';
  name: string;
  unitNote: string;
  /** Standard turnkey cost in 만원 */
  amountMan: number;
  /** Discounted cost in 만원 when DIY / direct-order is toggled ON */
  diyAmountMan?: number;
  /** Short label explaining what DIY / direct-order means for this trade */
  diyNote?: string;
  enabled: boolean;
  optional: boolean;
  linkedTo?: 'attic' | 'outdoorKitchen' | 'waterBasin' | 'windowStyle';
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
  /** Map of item.id -> true if user selects DIY / direct-order (셀프·직영 발주) */
  diyModes: Record<string, boolean>;
}

export const INITIAL_BUDGET_STATE: BudgetToggleState = {
  eastRetainingWall: true,
  carport2Car: true,
  waterBasin: false,
  barrierFreePkg: true,
  tripleLowEUpgrade: true,
  sunroomGlazing: true,
  landscapeFence: true,
  grade: 'standard',
  contingencyPct: 7,
  diyModes: {},
};

export const RECOMMENDED_DIY_IDS = [
  'trade-electric',
  'trade-furniture',
  'carport-2car',
  'outdoor-kitchen',
  'landscape-fence',
];

const GRADE_MULT: Record<BudgetGrade, number> = {
  economy: 0.9,
  standard: 1.0,
  premium: 1.14,
};

export const HOUSE_PYEONG = 29.2;

const DEFAULT_FUN_OPTIONS: FunOptions = {
  windowSeat: false,
  dutchDoor: false,
  screenPorch: false,
  sauna: false,
  firePitGamasot: false,
  rainwaterTank: false,
  vinePergola: false,
};

export function calculateBudget(
  structure: StructuralOption,
  conversionPyeong: number,
  hasAttic: boolean,
  b: BudgetToggleState,
  archStyle: ArchitectureStyle = 'ando',
  ecoHeating: EcoHeatingOption = 'solarHybrid',
  hasOutdoorKitchen = true,
  hasWaterBasin = false,
  windowStyle: 'framed' | 'full' = 'framed',
  atticMode: AtticMode = hasAttic ? 'stair' : 'none',
  funOptions: FunOptions = DEFAULT_FUN_OPTIONS
): {
  items: (BudgetItem & { effectiveMan: number; isDiy: boolean; diySavedMan: number })[];
  totalMan: number;
  subtotalConstructionMan: number;
  taxAndPermitMan: number;
  contingencyMan: number;
  farmlandTaxSavedMan: number;
  totalDiySavedMan: number;
  option1TotalMan: number;
  option2TotalMan: number;
  option3TotalMan: number;
} {
  const m = GRADE_MULT[b.grade];
  const isRC = structure === 'option2';
  const isPanel = structure === 'option3';

  // Style adjustment applied across roof & exterior finish trades
  const styleDelta = ARCH_STYLE_SPECS[archStyle].costDeltaMan;
  const roofBase =
    archStyle === 'ando'
      ? 2600
      : archStyle === 'hanokModern'
      ? 2300
      : archStyle === 'passiveShed'
      ? 1950
      : archStyle === 'geniusPavilion'
      ? 1650
      : archStyle === 'yooCourtyard'
      ? 2500
      : 1750;

  const exteriorBase =
    isPanel
      ? 1450
      : archStyle === 'geniusPavilion'
      ? 1850
      : archStyle === 'yooCourtyard'
      ? 2900
      : archStyle === 'localApt'
      ? 2100
      : isRC
      ? 3400
      : 2650;

  // Compact factor for geniusPavilion (23평), max 29.8평 for option3 (건축신고 최대치 98.5㎡)
  const areaScale = isPanel ? 1.02 : archStyle === 'geniusPavilion' ? 0.8 : 1.0;

  const conversionSqm = conversionPyeong * PYEONG_TO_SQM;
  const fullSqm = SITE_TOTAL_PYEONG * PYEONG_TO_SQM;
  const feePerSqmMan = 2.4;
  const farmlandFeeMan = Math.round(conversionSqm * feePerSqmMan);
  const farmlandTaxSavedMan = Math.round((fullSqm - conversionSqm) * feePerSqmMan);

  const atticCostMan = Math.round((isRC ? 3900 : isPanel ? 1950 : 2600) * m);
  const ecoSpec = ECO_HEATING_SPECS[ecoHeating];

  const rawItems: BudgetItem[] = [
    // === 1. 기초·골조·지붕·단열 (핵심 구조 — 전문 시공 필수) ===
    {
      id: 'trade-foundation',
      category: 'structure',
      name: '① 기초 콘크리트 공사 (GL+45cm 매트기초 · 방수 · 버림)',
      unitNote: '터파기, 잡석다짐, 철근 배근, 레미콘 타설, 기초 외단열',
      amountMan: Math.round((isPanel ? 2050 : 2500) * areaScale * m),
      enabled: true,
      optional: false,
      tip: '폭우 침수 방지(GL+45cm) 및 동결심도(포천 1.2m) 확보 — 전문 시공 필수',
    },
    {
      id: 'trade-framing',
      category: 'structure',
      name: isRC
        ? '② 골조 공사 (2안: 철근콘크리트 RC 제치장 거푸집 · 타설)'
        : isPanel
        ? '② 골조·패널 공사 (3안: 아연도금 경량철골 + 150~200T 준불연 패널 · 29.8평 최대치)'
        : '② 골조 공사 (1안: 2×6 경량목구조 · 구조용 합판 · 철물)',
      unitNote: isRC
        ? '노출 콘크리트 폼타이 거푸집 + 고강도 레미콘 + 열교차단재'
        : isPanel
        ? '건축신고 최대 면적 98.5㎡(29.8평) · 아연도금 각관 + 고단열 우레탄/그라스울 패널'
        : '북미산 구조목(SPF) + 내진 철물 + 투습방수지 (타이벡)',
      amountMan: Math.round((isRC ? 9600 : isPanel ? 3550 : 5100) * areaScale * m),
      enabled: true,
      optional: false,
      tip: isPanel
        ? '저가 창고용 EPS 패널 금지! 반드시 150~200T 준불연 고단열 패널 + 아연도금 강재 사용'
        : '구조 안전과 직결되므로 반드시 숙련 전문 팀 시공',
    },
    {
      id: 'trade-roof',
      category: 'structure',
      name: `③ 지붕 · 방수 · 처마 공사 (${ARCH_STYLE_SPECS[archStyle].shortLabel})`,
      unitNote: isPanel
        ? '200T 지붕 패널 + 단순 외쪽지붕(12°) + 1.3m 스틸 처마 (빗소리·누수 차단)'
        : ARCH_STYLE_SPECS[archStyle].rainSnowRating,
      amountMan: Math.round((isPanel ? 1250 : roofBase) * areaScale * m),
      enabled: true,
      optional: false,
    },
    {
      id: 'trade-insulation',
      category: 'structure',
      name: isPanel
        ? '④ 기밀 · 차음 보강 공사 (석고보드 2겹 + 기밀테이프 · 빗소리 차단)'
        : '④ 고단열 · 기밀 공사 (포천 영하 15℃ 중부1지역 기준)',
      unitNote: isPanel
        ? '패널 이음부 우레탄폼 기밀 + 천장·벽 석고보드 2P 시공으로 빗소리·결로 완벽 차단'
        : '외단열 비드법/미네랄울 + 천장 수성연질폼 + 기밀테이프',
      amountMan: Math.round((isPanel ? 950 : 1850) * areaScale * m),
      enabled: true,
      optional: false,
      tip: '겨울 난방비를 좌우하는 핵심 공정 — 아끼지 말고 전문 시공 권장',
    },
    {
      id: 'trade-exterior',
      category: 'structure',
      name: '⑤ 외장 마감 공사 (징크 · 노출콘크리트 · 벽돌 · 스타코)',
      unitNote: `선택 스타일(${ARCH_STYLE_SPECS[archStyle].shortLabel}) 외벽 마감 및 물끊기 후레싱`,
      amountMan: Math.round(exteriorBase * areaScale * m),
      diyAmountMan: Math.round(exteriorBase * areaScale * m * 0.85),
      diyNote: '외장 전문팀 직영 분리발주 시 시공사 마진 약 15% 절감',
      enabled: true,
      optional: false,
    },
    {
      id: 'trade-windows',
      category: 'structure',
      name:
        windowStyle === 'framed'
          ? '⑥ 창호 · 현관문 · 중문 (절제형 액자창 · 허리벽 단열 적용)'
          : '⑥ 창호 · 현관문 · 중문 (바닥~천장 대형 통창 적용)',
      unitNote:
        windowStyle === 'framed'
          ? '안방·서재 65cm 단열 허리벽 + 거실 운악산 액자창 + 3연동 중문 (통창 대비 -1,100만 절감)'
          : '남향 전면 대형 통창 + 단열 현관문 + 0mm 3연동 슬라이딩 중문',
      amountMan: Math.round((windowStyle === 'framed' ? 1650 : 2750) * areaScale * m),
      diyAmountMan: Math.round((windowStyle === 'framed' ? 1420 : 2380) * areaScale * m),
      diyNote: '창호 대리점 직접 발주(LX/KCC/이건 등) 시 약 14% 절감',
      enabled: true,
      optional: false,
      linkedTo: 'windowStyle',
    },

    // === 2. 설비 · 전기 · 실내 마감 · 가구 (셀프/직영 절감 효과 큰 영역!) ===
    {
      id: 'trade-plumbing',
      category: 'interior',
      name: '⑦ 설비 · 온돌 난방 배관 · 위생 배관 공사',
      unitNote: '방통(기포콘크리트+미장), 엑셀 난방관, 분배기, 0mm 트렌치 배수',
      amountMan: Math.round(1750 * areaScale * m),
      enabled: true,
      optional: false,
      tip: '누수 하자 방지를 위해 전문 설비팀 시공 필수',
    },
    {
      id: 'trade-electric',
      category: 'interior',
      name: '⑧ 전기 배선 · LED 조명 · 야간 무장애 풋등 · 통신',
      unitNote: '분전반, 콘센트, 스위치, 간접등, CCTV·인터넷 배선',
      amountMan: Math.round(1250 * areaScale * m),
      diyAmountMan: Math.round(1000 * areaScale * m),
      diyNote: '조명기구·스위치(을지로/온라인) 직접 구매 + 직영 시공 시 약 250만 절감',
      enabled: true,
      optional: false,
    },
    {
      id: 'trade-interior-finish',
      category: 'interior',
      name: '⑨ 실내 목공 · 석고보드 · 도배/페인트 · 오크마루 · 욕실 타일',
      unitNote: '내부 가벽, 방문 6개소, 천연 오크마루, 욕실 논슬립 포세린 타일',
      amountMan: Math.round((isPanel ? 2450 : 3550) * areaScale * m),
      diyAmountMan: Math.round((isPanel ? 1980 : 2900) * areaScale * m),
      diyNote: '도배·친환경 페인트·실리콘·일부 타일 직영/셀프 시 약 470~650만 절감',
      enabled: true,
      optional: false,
    },
    {
      id: 'trade-furniture',
      category: 'interior',
      name: '⑩ ㄷ자 주방 싱크대 · 드레스룸 붙박이장 · 신발장 · 욕실 도기',
      unitNote: '주방 상하부장·인덕션·후드, 세면대·양변기·수전 일체',
      amountMan: Math.round(1750 * areaScale * m),
      diyAmountMan: Math.round(1280 * areaScale * m),
      diyNote: '사제 공장 직거래(주방·붙박이) + 도기 온라인 직구 시 약 470만 절감',
      enabled: true,
      optional: false,
    },

    // === 3. 특화 디자인 · 친환경 난방 · 다락 옵션 ===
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
      id: 'attic-ladder',
      category: 'option',
      name: '후면 사다리 창고 다락방 (+4.5평 · 패시브 고기밀 접이식 사다리)',
      unitNote: '다용도실·복도 상부 경사지붕 여유공간 + 파크로(FAKRO) 고단열 천장 사다리 + 환기창',
      amountMan: Math.round(650 * m),
      diyAmountMan: Math.round(480 * m),
      diyNote: '합판 마감·사다리 직구 시 약 170만 절감 (1층 면적 0평 차지 · 세금 미산입)',
      enabled: atticMode === 'ladder',
      optional: true,
      linkedTo: 'attic',
      tip: '경사지붕 평균고 1.8m 이하 합법 서비스 면적 — 70대 어르신 대신 자녀가 짐 꺼내는 특대 창고',
    },
    {
      id: 'attic-stargazing',
      category: 'option',
      name: '별자리 다락방 (+5.5평) + 15° 경사 3중 천창 · 고정 수납계단',
      unitNote: '전동 암막 블라인드 + 단열 슬라이딩 출입문 포함 (쌍둥이 손주 아지트)',
      amountMan: atticCostMan,
      enabled: atticMode === 'stair',
      optional: true,
      linkedTo: 'attic',
      tip: '건축법상 바닥면적 미산입 (취득세·건폐율 증가 없음)',
    },
    {
      id: 'triple-lowe',
      category: 'option',
      name: '남향 대형 창호 3중 로이유리 업그레이드 (포천 -15℃)',
      unitNote: '거실·안방 운악산 차경창 고성능 시스템창호 차액',
      amountMan: Math.round(950 * m),
      enabled: b.tripleLowEUpgrade,
      optional: true,
    },
    {
      id: 'sunroom-glazing',
      category: 'option',
      name: '현관 유리 방풍실(전실/썬룸) 이중 시스템 샷시',
      unitNote: '약 2.1평 겨울철 외풍 차단 + 미니 온실 겸용',
      amountMan: Math.round(520 * m),
      diyAmountMan: Math.round(390 * m),
      diyNote: '입주 후 지역 샷시 전문업체 직접 발주 시 약 130만 절감',
      enabled: b.sunroomGlazing,
      optional: true,
    },
    {
      id: 'barrier-free',
      category: 'option',
      name: '70대 어르신 무장애(Barrier-Free) 특화 패키지',
      unitNote: '전 구간 0mm 매립 레일 · 1:12 경사로 · 스테인리스 안전 손잡이',
      amountMan: Math.round(580 * m),
      diyAmountMan: Math.round(450 * m),
      diyNote: '안전 손잡이·야간 풋등 자재 직접 구매 설치 시 약 130만 절감',
      enabled: b.barrierFreePkg,
      optional: true,
    },
    {
      id: 'water-basin',
      category: 'option',
      name: '안도 다다오 얕은 수공간(연못) — 선택 옵션',
      unitNote: '기본 제외(현무암 자갈·디딤석 정원 적용) · 모기/청소/동파 부담 없는 실용 마당 권장',
      amountMan: Math.round(820 * m),
      diyAmountMan: Math.round(250 * m),
      diyNote: '연못 대신 "현무암 자갈 빗물정원" 셀프 시공 시 약 570만 절감',
      enabled: hasWaterBasin,
      optional: true,
      linkedTo: 'waterBasin',
    },
    {
      id: 'fun-window-seat',
      category: 'option',
      name: '① 창가 붙박이 윈도우 시트 (거실·서재 운악산 명당 벤치 + 하부 수납)',
      unitNote: '남향 창틀 하부 50cm 확장 목공 벤치 + 맞춤 방석 쿠션',
      amountMan: Math.round(120 * m),
      diyAmountMan: Math.round(70 * m),
      diyNote: '목공 시 틀만 잡고 쿠션 온라인 맞춤 시 약 50만 절감',
      enabled: funOptions.windowSeat,
      optional: true,
    },
    {
      id: 'fun-dutch-door',
      category: 'option',
      name: '② 상하 분리 더치 도어 (다용도실 북측 텃밭 보조출입문)',
      unitNote: '위쪽만 열어 환기·택배 수령, 아래는 닫아 벌레·손주 안전 확보',
      amountMan: Math.round(85 * m),
      diyAmountMan: Math.round(60 * m),
      diyNote: '기성 더치 도어 직구 납품 시 약 25만 절감',
      enabled: funOptions.dutchDoor,
      optional: true,
    },
    {
      id: 'fun-screen-porch',
      category: 'option',
      name: '③ 방충망 스크린 포치 (거실 앞 1.4m 깊은 처마 롤 방충망)',
      unitNote: '여름밤 포천 모기·날벌레 없이 삼겹살·차 마시는 야외 거실',
      amountMan: Math.round(240 * m),
      diyAmountMan: Math.round(165 * m),
      diyNote: '입주 후 지역 샷시/롤방충망 업체 직접 시공 시 약 75만 절감',
      enabled: funOptions.screenPorch,
      optional: true,
    },
    {
      id: 'fun-sauna',
      category: 'option',
      name: '④ 1평 건식 편백(히노끼) 핀란드/원적외선 사우나 부스 (장모님 픽!)',
      unitNote: '서재 코너 1~2인용 완제품 부스 (220V 콘센트 직결 · 습기/곰팡이 0%)',
      amountMan: Math.round(340 * m),
      diyAmountMan: Math.round(260 * m),
      diyNote: '국내 편백 사우나 공장 직구(배송·설치 포함) 시 약 80만 절감',
      enabled: funOptions.sauna,
      optional: true,
      tip: '습식 대신 건식 원적외선/핀란드 겸용 부스를 쓰면 결로 걱정 없고 1회 전기료 300~500원 수준',
    },
    {
      id: 'fun-firepit-gamasot',
      category: 'civil',
      name: '⑤ 야외 가마솥 걸이 + 파이어핏(불멍 화덕)',
      unitNote: '야외 주방 옆 내화벽돌 둥근 화덕(고구마·불멍) + 미니 가마솥 아궁이',
      amountMan: Math.round(180 * m),
      diyAmountMan: Math.round(95 * m),
      diyNote: '화덕·가마솥 자재 직구 및 가족 셀프 조적 시 약 85만 절감',
      enabled: funOptions.firePitGamasot,
      optional: true,
    },
    {
      id: 'fun-rainwater-tank',
      category: 'civil',
      name: '⑥ 지붕 빗물 저장 탱크 (1,000L · 텃밭 물주기 무료)',
      unitNote: '처마 홈통 여과기 직결 + 하부 밸브(165평 텃밭 관수 수도세 0원)',
      amountMan: Math.round(75 * m),
      diyAmountMan: Math.round(45 * m),
      diyNote: 'PE 빗물탱크 온라인 구매 후 셀프 연결 시 약 30만 절감',
      enabled: funOptions.rainwaterTank,
      optional: true,
    },
    {
      id: 'fun-vine-pergola',
      category: 'civil',
      name: '⑦ 포도·등나무 덩굴 파고라 (트렐리스 와이어 + 묘목 식재)',
      unitNote: '야외 주방 파고라에 포도·등나무를 올려 여름 천연 그늘 + 가을 수확',
      amountMan: Math.round(90 * m),
      diyAmountMan: Math.round(35 * m),
      diyNote: '포천 묘목장 직구 + 스테인리스 와이어 셀프 시공 시 약 55만 절감',
      enabled: funOptions.vinePergola,
      optional: true,
    },

    // === 4. 현장 토목 · 외부 공종 (입주 후 직영/셀프 절감 최상!) ===
    {
      id: 'east-retaining',
      category: 'civil',
      name: '동측 절토면(+1.8m) 조경석 옹벽 + U자 콘크리트 배수로',
      unitNote: '360° 영상 확인 필수 보강 공종 (약 30m 구간 · 기존 집수정 연결)',
      amountMan: Math.round(1250 * m),
      diyAmountMan: Math.round(920 * m),
      diyNote: '포천 현지 포크레인·조경석 직영 발주 시 약 330만 절감',
      enabled: b.eastRetainingWall,
      optional: true,
    },
    {
      id: 'carport-2car',
      category: 'civil',
      name: '병렬 2대 주차장 콘크리트 패드 + 스틸 카포트 지붕',
      unitNote: 'ES300h + 포터 2대 동시 주차 (5.2m × 5.0m)',
      amountMan: Math.round(850 * m),
      diyAmountMan: Math.round(580 * m),
      diyNote: '입주 후 포천 현지 철물·어닝 업체 직영 시공 시 약 270만 절감',
      enabled: b.carport2Car,
      optional: true,
    },
    {
      id: 'outdoor-kitchen',
      category: 'civil',
      name: '외부 주방 (스테인리스 싱크·부동전) + 바비큐 파고라',
      unitNote: '본채-10평 농막 사이 중정 배치 (김장·텃밭 세척·가족 바비큐)',
      amountMan: Math.round(450 * m),
      diyAmountMan: Math.round(260 * m),
      diyNote: '기성 스텐 싱크대+조립식 파고라 키트 셀프 설치 시 약 190만 절감',
      enabled: hasOutdoorKitchen,
      optional: true,
      linkedTo: 'outdoorKitchen',
    },
    {
      id: 'landscape-fence',
      category: 'civil',
      name: '외부 조경 · 잔디 마당 · 동측 차폐 식재 · 야외 수전',
      unitNote: '기존 쇄석길·보강블록·10평 농막 존치 연계 정리',
      amountMan: Math.round(750 * m),
      diyAmountMan: Math.round(320 * m),
      diyNote: '잔디·묘목 직접 식재(가족 셀프 조경) 시 약 430만 절감!',
      enabled: b.landscapeFence,
      optional: true,
    },

    // === 5. 설계 · 인허가 · 가분할 · 기반 인입 ===
    {
      id: 'design-permit',
      category: 'permit',
      name: '건축 설계 · 인허가 · 감리비',
      unitNote: '실시설계 + 건축허가/신고 + 사용승인',
      amountMan: Math.round(1700 * (b.grade === 'premium' ? 1.15 : 1.0)),
      enabled: true,
      optional: false,
    },
    {
      id: 'survey-split',
      category: 'permit',
      name: '토목 측량 · 가분할 · 개발행위허가비',
      unitNote: `300평 중 대지 ${conversionPyeong}평 가분할 측량 (10평 농막 존치 협의)`,
      amountMan: 600,
      enabled: true,
      optional: false,
    },
    {
      id: 'farmland-fee',
      category: 'permit',
      name: '농지보전부담금 (대지 전용 면적 비례)',
      unitNote: `${conversionPyeong}평 (${Math.round(conversionSqm)}㎡) 전용 · 전체 전용 대비 약 ${farmlandTaxSavedMan.toLocaleString()}만 원 절감`,
      amountMan: farmlandFeeMan,
      enabled: true,
      optional: false,
    },
    {
      id: 'utilities',
      category: 'permit',
      name: '상수도/지하수 · 정화조 · 전기/통신 인입비',
      unitNote: '단독주택 기반시설 인입 및 보일러 연료탱크',
      amountMan: 1050,
      enabled: true,
      optional: false,
    },
  ];

  // Apply DIY / direct-order savings
  const enriched = rawItems.map((item) => {
    const isDiy = Boolean(item.diyAmountMan !== undefined && b.diyModes[item.id]);
    const effectiveMan = isDiy && item.diyAmountMan !== undefined ? item.diyAmountMan : item.amountMan;
    const diySavedMan = item.enabled && isDiy ? item.amountMan - effectiveMan : 0;
    return { ...item, effectiveMan, isDiy, diySavedMan };
  });

  const activeConstruction = enriched
    .filter(
      (i) =>
        i.enabled &&
        (i.category === 'structure' ||
          i.category === 'interior' ||
          i.category === 'option' ||
          i.category === 'civil')
    )
    .reduce((acc, i) => acc + i.effectiveMan, 0);

  const activePermit = enriched
    .filter((i) => i.enabled && i.category === 'permit')
    .reduce((acc, i) => acc + i.effectiveMan, 0);

  const totalDiySavedMan = enriched.reduce((acc, i) => acc + i.diySavedMan, 0);

  const acquisitionTaxMan = Math.round(activeConstruction * 0.0316);
  enriched.push({
    id: 'acq-tax',
    category: 'tax',
    name: '취득세 및 소유권 보존등기 제비용 (약 3.16%)',
    unitNote: '신축 주택 과세표준 기준 추정 (농촌주택개량 시 최대 280만 감면 가능)',
    amountMan: acquisitionTaxMan,
    effectiveMan: acquisitionTaxMan,
    isDiy: false,
    diySavedMan: 0,
    enabled: true,
    optional: false,
  });

  const contingencyMan = Math.round((activeConstruction * b.contingencyPct) / 100);
  if (b.contingencyPct > 0) {
    enriched.push({
      id: 'contingency',
      category: 'tax',
      name: `예비비 (공사비의 ${b.contingencyPct}%)`,
      unitNote: '지반·자재 단가 변동 및 현장 추가 공종 대비',
      amountMan: contingencyMan,
      effectiveMan: contingencyMan,
      isDiy: false,
      diySavedMan: 0,
      enabled: true,
      optional: false,
    });
  }

  const totalMan = activeConstruction + activePermit + acquisitionTaxMan + contingencyMan;

  // Comparison totals for 1안 (목구조) / 2안 (RC) / 3안 (29.8평 주거용 조립식)
  const multTax = 1 + 0.0316 + b.contingencyPct / 100;
  const opt1Base = Math.round((5100 + 2500 + roofBase + 1850 + 2650 + 3550) * m);
  const opt2Base = Math.round((9600 + 2500 + roofBase + 1850 + 3400 + 3550) * m);
  const opt3Base = Math.round((3550 + 2050 + 1250 + 950 + 1450 + 2450) * 1.02 * m);
  const curBase = isRC ? opt2Base : isPanel ? opt3Base : opt1Base;

  const option1TotalMan = structure === 'option1' ? totalMan : Math.round(totalMan + (opt1Base - curBase) * multTax);
  const option2TotalMan = structure === 'option2' ? totalMan : Math.round(totalMan + (opt2Base - curBase) * multTax);
  const option3TotalMan = structure === 'option3' ? totalMan : Math.round(totalMan + (opt3Base - curBase) * multTax);

  void styleDelta;

  return {
    items: enriched,
    totalMan,
    subtotalConstructionMan: activeConstruction,
    taxAndPermitMan: activePermit + acquisitionTaxMan,
    contingencyMan,
    farmlandTaxSavedMan,
    totalDiySavedMan,
    option1TotalMan,
    option2TotalMan,
    option3TotalMan,
  };
}

export function formatKrwMan(man: number): string {
  const eok = Math.floor(man / 10000);
  const rem = Math.round(man % 10000);
  if (eok === 0) return `${rem.toLocaleString()}만 원`;
  if (rem === 0) return `${eok}억 원`;
  return `${eok}억 ${rem.toLocaleString()}만 원`;
}

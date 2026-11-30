import {
  ArchitectureStyle,
  EcoHeatingOption,
  RoomSpec,
  SitePoint,
  StructuralOption,
} from '../types/architecture';

export const ARCH_STYLE_SPECS: Record<
  ArchitectureStyle,
  {
    shortLabel: string;
    title: string;
    architectRef: string;
    rainSnowRating: string;
    costDeltaMan: number;
    summary: string;
    highlights: string[];
  }
> = {
  ando: {
    shortLabel: '모던 콘크리트',
    title: '모던 노출 콘크리트 평지붕 + 수공간',
    architectRef: '양식: 미니멀 모던 · 노출 콘크리트 수평 처마',
    rainSnowRating: '평지붕 방수·드레인 정기 관리 필요',
    costDeltaMan: 0,
    summary: '노출 콘크리트 수평 처마(1.15m)와 상부 천창, 수면 반사로 갤러리 같은 공간감을 연출합니다.',
    highlights: [
      '군더더기 없는 수평 라인과 압도적인 모던 외관',
      '수공간과 대형 픽스창으로 운악산 차경 극대화',
    ],
  },
  hanokModern: {
    shortLabel: '모던 한옥',
    title: '모던 한국식 깊은 처마(1.45m) + 툇마루',
    architectRef: '양식: 현대 한국 건축 · 박공 경사지붕 & 깊은 처마',
    rainSnowRating: '운악산 집중호우·폭설 배수 최상 (누수 리스크 최소)',
    costDeltaMan: -1400,
    summary: '박공 경사지붕과 1.45m 깊은 목재 처마·툇마루로 비 오는 날에도 창문을 열고 산을 바라볼 수 있습니다.',
    highlights: [
      '비가 들이치지 않는 깊은 처마 아래 툇마루·차담 공간',
      '평지붕 대비 방수·유지관리 부담 적고 어르신께 가장 편안한 정서',
    ],
  },
  passiveShed: {
    shortLabel: '패시브+태양광',
    title: '친환경 패시브 외쪽지붕 + 고측창 + 태양광',
    architectRef: '참고 컨셉: 한국형 패시브하우스 · 친환경 저에너지 주택',
    rainSnowRating: '단일 경사 배수 우수 + 지붕 천창 없어 누수 0%',
    costDeltaMan: -1800,
    summary: '남향 단일 경사지붕에 3kW 태양광을 얹고, 북측 높은 벽 상단에 고측창을 두어 채광과 난방비 절감을 극대화합니다.',
    highlights: [
      '지붕을 뚫지 않는 고측창(Clerestory)으로 공사비 절감 & 누수 차단',
      '남향 경사 지붕 각도가 태양광 발전 효율에 최적화',
    ],
  },
  geniusPavilion: {
    shortLabel: '징크 파빌리온',
    title: '징크 파빌리온 (본채+별채 연계 실속형)',
    architectRef: '양식: 모던 징크 외장 · 투 파빌리온(본채+별채 연계)',
    rainSnowRating: '외쪽지붕 배수 최상 + 현무암 빗물정원(동파 0%)',
    costDeltaMan: -6200,
    summary: '기존 10평 그레이 징크 농막과 동일한 세로 골 징크로 본채를 통일하고, 검은 스틸 회랑 처마로 두 동을 하나의 작품처럼 연결합니다.',
    highlights: [
      '10평 농막을 별채 주인공으로 승화 + 23평 컴팩트 패시브 본채로 약 6,200만 원 절감',
      '외부 무광 징크 × 내부 따뜻한 자작나무/오크 반전 디자인',
    ],
  },
  yooCourtyard: {
    shortLabel: '적벽돌 중정',
    title: '적벽돌 중정 하우스 (분동 · 회랑 · 외부 거실)',
    architectRef: '양식: 한국형 벽돌 중정 · 회랑 지붕 & 프라이빗 마당',
    rainSnowRating: '파라펫 지붕 + 지붕 있는 중정 회랑(비 안 맞고 농막 이동)',
    costDeltaMan: -800,
    summary: '따뜻한 적벽돌 외장과 서측 벽돌 담장으로 창고 시선을 완벽히 끊고, 본채와 10평 농막을 회랑 지붕으로 연결해 아늑한 외부 거실을 만듭니다.',
    highlights: [
      '본채-중정-10평 농막이 하나의 프라이빗 안마당으로 통합',
      '거실과 높이가 같은 목재 데크로 ' + "'외부 거실'" + ' 완성',
    ],
  },
  localApt: {
    shortLabel: '실속 박공형',
    title: '실속 박공 파벽돌 (표준 전원주택 · 하자 최소화)',
    architectRef: '양식: 국내 표준 박공지붕 · 실용 평면 & 유지관리 최적화',
    rainSnowRating: '아스팔트 슁글 박공지붕 (시공 용이·유지보수 간편)',
    costDeltaMan: -3600,
    summary: '어르신께 가장 익숙한 아파트식 실용 구조에 붉은/회색 파벽돌·박공지붕·흰색 창호를 적용해 공사비와 시공 리스크를 최소화합니다.',
    highlights: [
      '지역 시공사 누구나 능숙하게 시공 가능해 하자 리스크 최저',
      '익숙하고 편안한 아파트형 동선과 안정적인 예산',
    ],
  },
};

export const ECO_HEATING_SPECS: Record<
  EcoHeatingOption,
  {
    label: string;
    costDeltaMan: number;
    winterMonthlyBill: string;
    summary: string;
  }
> = {
  boiler: {
    label: '일반 보일러 (기름/LPG)',
    costDeltaMan: 0,
    winterMonthlyBill: '월 약 35 ~ 50만 원 (포천 한파 기준)',
    summary: '초기 설치비는 기본 포함이지만, 포천 영하 15℃ 혹한기에는 연료비 부담이 큽니다.',
  },
  geothermal: {
    label: '지열 히트펌프 (정부 보조)',
    costDeltaMan: 650,
    winterMonthlyBill: '월 약 10 ~ 16만 원 (약 65% 절감)',
    summary: '땅속 일정 온도(15℃)를 이용해 사계절 냉·난방. 국비·지자체 보조금 적용 시 자부담 약 600~700만 원대.',
  },
  solarHybrid: {
    label: '태양광 3kW + 전열교환기',
    costDeltaMan: 480,
    winterMonthlyBill: '월 약 15 ~ 22만 원 (약 50% 절감)',
    summary: '정부 지원 태양광(자부담 약 130만) + 폐열회수 환기장치(전열교환기)로 실내 열손실을 최소화.',
  },
};

export const PYEONG_TO_SQM = 3.305785;

/**
 * Exact real-world cadastral silhouette of 경기도 포천시 화현면 화현리 510-3 (300평 / 991.7㎡)
 * traced from Kakao Map (North = -Z up, South = +Z down, West = -X left, East = +X right):
 * - NE corner (+10.9, -28.9): Gravel access road arriving from North (배상면주가 방면)
 * - NW neighbor (-22 ~ -12, -34 ~ -21): 4-story building (red '4' on map)
 * - NE neighbor (+14 ~ +21, -36 ~ -16): Adjacent warehouse buildings (창고)
 * - South (+Z): Open valley tapering toward S/SSE, facing Unaksan ridge (남향 조망!)
 * Shoelace area = 991.7㎡ (300.0평)
 */
export const SITE_POLYGON: SitePoint[] = [
  { x: -17.1, z: -19.0 }, // V0: NW corner
  { x: 10.9, z: -28.9 },  // V1: NE corner (North gravel access road entry)
  { x: 7.5, z: 3.0 },     // V2: Mid-East kink
  { x: 15.2, z: 19.0 },   // V3: SE corner
  { x: 7.3, z: 33.2 },    // V4: South narrow tip
  { x: 0.7, z: 24.7 },    // V5: SW bend
];

export const SITE_TOTAL_SQM = 991.7;
export const SITE_TOTAL_PYEONG = 300;

/**
 * Returns the [minX, maxX] horizontal span of SITE_POLYGON at a given Z coordinate.
 */
export function getSiteXSpanAtZ(z: number): [number, number] {
  const xs: number[] = [];
  const n = SITE_POLYGON.length;
  for (let i = 0; i < n; i++) {
    const a = SITE_POLYGON[i];
    const b = SITE_POLYGON[(i + 1) % n];
    if ((a.z <= z && b.z >= z) || (b.z <= z && a.z >= z)) {
      if (Math.abs(b.z - a.z) < 1e-6) {
        xs.push(a.x, b.x);
      } else {
        const t = (z - a.z) / (b.z - a.z);
        xs.push(a.x + (b.x - a.x) * t);
      }
    }
  }
  if (xs.length === 0) return [-5, 5];
  return [Math.min(...xs), Math.max(...xs)];
}

/**
 * Clips SITE_POLYGON by horizontal line z <= splitZ (North residential conversion zone)
 * or z >= splitZ (South farmland zone) using Sutherland-Hodgman half-plane clipping.
 */
export function clipSitePolygonByZ(splitZ: number, keepNorth: boolean): SitePoint[] {
  const inside = (p: SitePoint) => (keepNorth ? p.z <= splitZ : p.z >= splitZ);
  const out: SitePoint[] = [];
  const n = SITE_POLYGON.length;
  for (let i = 0; i < n; i++) {
    const a = SITE_POLYGON[i];
    const b = SITE_POLYGON[(i + 1) % n];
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

function polygonArea(pts: SitePoint[]): number {
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sum += a.x * b.z - b.x * a.z;
  }
  return Math.abs(sum) / 2;
}

/**
 * Binary-searches the horizontal E-W split line Z so that the North residential conversion zone
 * (connected to the NE entry road) equals conversionPyeong (120 ~ 150평).
 */
export function getConversionSplitZ(conversionPyeong: number): number {
  const targetSqm = conversionPyeong * PYEONG_TO_SQM;
  let lo = -26.0;
  let hi = 24.0;
  for (let iter = 0; iter < 28; iter++) {
    const mid = (lo + hi) / 2;
    const area = polygonArea(clipSitePolygonByZ(mid, true));
    if (area < targetSqm) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) / 2;
}

/**
 * House alignment parallel to the straight North-Northwest retaining-block boundary
 * (V0: -17.1,-19.0 to V1: +10.9,-28.9 -> atan2(-9.9, 28.0) = -19.47°).
 * Rotating the house by -19.5° aims the 3-Bay facade directly SSE (~160.5°, 남동향)
 * straight toward Unaksan ridge with zero dead triangular space behind the house!
 */
export const HOUSE_ROTATION_DEG = -19.5;
export const HOUSE_ROTATION_RAD = (HOUSE_ROTATION_DEG * Math.PI) / 180;

/**
 * Main house anchor (center of the 14.2m x 6.8m footprint) in Site Local Coordinates.
 * Placed parallel to the straight NW-NE concrete retaining block edge with ~2.3m setback.
 */
export const HOUSE_CENTER = {
  x: -2.6,
  z: -16.8,
};

export const HOUSE_ORIGIN = {
  x: HOUSE_CENTER.x - 7.1,
  z: HOUSE_CENTER.z - 3.4,
};

export const HOUSE_SIZE = {
  width: 14.2,
  depth: 6.8,
  wallHeight: 3.15,
  eaveOverhangSouth: 1.15,
  eaveOverhangOther: 0.35,
  roofThickness: 0.36,
};

/**
 * 29.2평 (96.6㎡) Single-story 3-Bay South-Facing Floor Plan
 */
export const ROOMS: RoomSpec[] = [
  {
    id: 'master-bath-dress',
    name: '드레스룸 + 부부욕실',
    englishName: 'Dress & En-suite Bath',
    pyeong: 2.5,
    sqm: 8.3,
    x: 0.0,
    z: 0.0,
    w: 3.2,
    d: 2.1,
    category: 'bath',
    color: '#d4dce3',
    floorMaterial: '논슬립 포세린 타일 / 원목 마루',
    features: [
      '북서측 4층 건물 및 겨울 북풍을 1차 차단하는 코너 배치',
      '욕실 바닥 보일러 난방 연장 + 천장 복합 온풍기(휴젠뜨)로 겨울 히트쇼크 방지',
      '건식 세면대 + 무턱 샤워부스 + 매립형 스테인리스 안전 손잡이 보강',
    ],
    barrierFreeNote: '단차 0mm 트렌치 배수 및 휠체어 회전 반경 확보',
  },
  {
    id: 'master-bedroom',
    name: '안방',
    englishName: 'Master Bedroom',
    pyeong: 4.1,
    sqm: 13.4,
    x: 0.0,
    z: 2.1,
    w: 3.2,
    d: 4.7,
    category: 'private',
    color: '#e8dfd3',
    floorMaterial: '온돌용 천연 오크 원목마루',
    features: [
      '남향 운악산 방향 대형 3중 로이유리 시스템 창호 (풍부한 일조량)',
      '북서측 4층 건물 방향 무창 콘크리트 벽체로 완벽한 프라이버시 확보',
      '깊은 1.15m 처마로 여름 직사광선 차단·겨울 햇빛 유입',
    ],
    barrierFreeNote: '문턱 0mm 슬라이딩 도어 및 야간 저조도 풋등 설치',
  },
  {
    id: 'utility-boiler',
    name: '다용도실 / 보조주방',
    englishName: 'Utility & Sub-Kitchen',
    pyeong: 3.0,
    sqm: 9.9,
    x: 3.2,
    z: 0.0,
    w: 3.2,
    d: 3.1,
    category: 'service',
    color: '#d9ddd8',
    floorMaterial: '미끄럼 방지 자기질 타일',
    features: [
      '보조주방(2구 인덕션·후드·대형 싱크볼) + 김치냉장고·세탁기 일괄 수용 (냄새 차단)',
      '북측 외부 보조 출입문 + 처마 밑 온수 부동전(흙털이·장화 세척) 직결',
      '보일러·인버터는 북측 외부 전용 기계실로 분리하여 실내 무소음 구현',
    ],
    barrierFreeNote: '외부 동선 완만 경사 연결로 장보기·농작물 반입 용이',
  },
  {
    id: 'guest-study',
    name: '손님방 / 서재',
    englishName: 'Guest Room & Study',
    pyeong: 3.5,
    sqm: 11.6,
    x: 3.2,
    z: 3.1,
    w: 3.2,
    d: 3.7,
    category: 'private',
    color: '#e6e0d6',
    floorMaterial: '온돌용 천연 오크 원목마루',
    features: [
      '평소 어르신 취미·서재 공간, 주말·명절 자녀 및 쌍둥이 손주 침실 활용',
      '남향 앞마당·텃밭 및 운악산 능선 조망 창호',
      '다락방 옵션 선택 시 고정식 수납 계단으로 별자리 다락방 연결',
    ],
    barrierFreeNote: '폭 950mm 미닫이문으로 개방감 및 무장애 이동 확보',
  },
  {
    id: 'corridor',
    name: '북측 천창 갤러리 복도',
    englishName: 'Skylight Gallery',
    pyeong: 1.4,
    sqm: 4.6,
    x: 3.2,
    z: 2.1,
    w: 3.2,
    d: 1.0,
    category: 'corridor',
    color: '#dedad2',
    floorMaterial: '오크 원목마루 (노출 콘크리트 벽면)',
    features: [
      '북측 노출 콘크리트 벽면 상부 천창(Skylight) 자연광 연출',
      '상부 천창을 따라 자연광 그라데이션이 흐르는 갤러리 동선',
      '전 구간 벽면 연속 매립형 안전 손잡이',
    ],
    barrierFreeNote: '유효폭 확보 및 전 구간 단차 0mm 연속 바닥',
  },
  {
    id: 'living-kitchen',
    name: '거실 + 주방·식당',
    englishName: 'Living, Dining & Kitchen',
    pyeong: 11.5,
    sqm: 38.0,
    x: 6.4,
    z: 0.0,
    w: 5.8,
    d: 6.8,
    category: 'living',
    color: '#f0ebe2',
    floorMaterial: '천연 오크 원목마루 (주방부 포세린)',
    features: [
      '남측 40m 깊이 열린 정원·운악산 능선 차경 + 깊은 1.4m 처마·반외부 썬룸(겨울 온실) 확장존',
      '거실 입구 10~13인치 스마트 월패드(마당 CCTV 4ch·현관 인터폰·각방 보일러·일괄소등·자녀 앱 연동)',
      'ㄷ자형 주방 + 6인용 대형 가족 식탁 (바닥 매립 콘센트 · 현관 팬트리 직결 동선)',
      '북측 상부 수평 천창으로 낮 시간 균일한 자연 채광',
    ],
    barrierFreeNote: '거실-남측 테라스 0mm 무문턱 매립 레일 시스템 창호',
  },
  {
    id: 'public-bath',
    name: '공용 화장실',
    englishName: 'Common Bathroom',
    pyeong: 1.5,
    sqm: 5.0,
    x: 12.2,
    z: 0.0,
    w: 2.0,
    d: 2.5,
    category: 'bath',
    color: '#d4dce3',
    floorMaterial: '논슬립 포세린 타일',
    features: [
      '세면대만 문 밖 복도로 분리한 건식 세면대 (텃밭·손주 방문 시 손 씻기 최적화)',
      '욕실 바닥 보일러 난방 연장 + 천장 복합 온풍기(겨울 히트쇼크·곰팡이 방지)',
      '안전 손잡이 및 비상 호출 벨 배선',
    ],
    barrierFreeNote: '단차 0mm 무문턱 출입 및 미끄럼 방지 타일',
  },
  {
    id: 'entry-sunroom',
    name: '현관 + 유리 방풍실(전실)',
    englishName: 'Entry & Glass Windbreak Sunroom',
    pyeong: 2.1,
    sqm: 6.9,
    x: 12.2,
    z: 2.5,
    w: 2.0,
    d: 4.3,
    category: 'entry',
    color: '#d6e4e5',
    floorMaterial: '현무암 논슬립 석재 타일',
    features: [
      '북동측 진입로에서 노출 콘크리트 진입 벽체를 따라 꺾여 들어오는 출입 동선',
      '포천 영하 15℃ 한파 대응 이중 유리 방풍실(썬룸·온실 겸용)',
      '1:12 완만 콘크리트 경사로와 단차 0mm 직결',
    ],
    barrierFreeNote: '계단 없는 1:12 완만 경사로 + 신발 착좌 벤치',
  },
];

export const STRUCTURE_COMPARISON: Record<
  StructuralOption,
  {
    title: string;
    subtitle: string;
    badge: string;
    wallSpec: string;
    insulation: string;
    costIndex: string;
    atticCostAdd: string;
    constructionPeriod: string;
    pros: string[];
    cautions: string[];
  }
> = {
  option1: {
    title: '1안: 경량목구조 + 부분 노출 콘크리트',
    subtitle: '실용·고단열·가성비 중심',
    badge: '실용·고단열 추천',
    wallSpec: '2×6 경량목구조 + 외단열(EPS/미네랄울) + 북·서측 송판/노출 콘크리트 차폐벽',
    insulation: '포천 한파(-15℃ 이하) 최적화 중부1지역 패시브급 기밀·고단열',
    costIndex: '평당 약 750 ~ 880만 원 (약 2.2 ~ 2.6억)',
    atticCostAdd: '+ 약 2,000 ~ 3,300만 원 (별자리 다락방 + 경사 천창)',
    constructionPeriod: '약 4 ~ 5개월',
    pros: [
      '겨울철 난방비 절감 및 결로·열교 제어에 매우 유리',
      '북서측 4층 건물 차폐벽·진입 벽체에 노출 콘크리트 포인트 적용',
      '별자리 다락방 및 경사 천창 추가 시 2안 대비 비용 부담이 낮음',
    ],
    cautions: [
      '순수 RC 특유의 일체형 모노리스 질감은 포인트 구간 위주 구현',
      '외장재 접합부 방수·코킹 유지관리 필요',
    ],
  },
  option2: {
    title: '2안: 철근콘크리트(노출 콘크리트) + 실내 원목',
    subtitle: '미니멀 노출 콘크리트 조형미 구현 중심',
    badge: '디자인 원형 구현',
    wallSpec: '철근콘크리트(RC) 제치장 노출 콘크리트(폼타이 콘) + 고성능 내단열 + 실내 오크 원목',
    insulation: '중단열 또는 고성능 경질우레탄/페놀폼 내단열 + 열교차단재 필수 적용',
    costIndex: '평당 약 950 ~ 1,150만 원 (약 2.8 ~ 3.4억)',
    atticCostAdd: '+ 약 3,000 ~ 4,800만 원 (별자리 다락방 + 경사 천창)',
    constructionPeriod: '약 6 ~ 8개월',
    pros: [
      '노출 콘크리트 고유의 폼타이 매트릭스와 1.15m 캔틸레버 처마를 깔끔하게 구현',
      '북서측 4층 건물·북동측 창고 소음을 압도적으로 차단하는 차음 성능',
      '외부 노출 콘크리트의 차가움과 실내 원목의 따뜻함이 이루는 극적 대비',
    ],
    cautions: [
      '포천 혹한기 대비 캔틸레버·슬래브 열교 차단 디테일과 기밀 시공 필수',
      '숙련된 노출 콘크리트 거푸집 시공팀 선정에 따라 품질 및 예산 편차 발생',
    ],
  },
  option3: {
    title: '3안: 주거용 조립식 (경량철골 + 200T 고단열 패널 + 징크)',
    subtitle: '29.8평(건축신고 최대치) 초가성비 · 10평 농막과 완벽 통일',
    badge: '최대 평수·최저가',
    wallSpec: 'GL+45cm 매트기초 + 아연도금 경량철골 + 준불연 150~200T 고단열 패널 + 세로골 그레이 징크 외장 + 실내 석고2P',
    insulation: '중부1지역 준불연 150~200T + 허리벽 절제형 국산 1등급 이중창으로 결로·냉기 차단',
    costIndex: '평당 약 420 ~ 520만 원 (29.8평 본채 약 1.3 ~ 1.55억)',
    atticCostAdd: '+ 약 1,600 ~ 2,400만 원 (경량철골 다락)',
    constructionPeriod: '약 2.5 ~ 3.5개월 (최단 공기)',
    pros: [
      '건축신고 최대치(29.8평/98.5㎡)로 넉넉하게 지으면서도 1.5억 안팎 총사업비 실현',
      '기존 10평 그레이 징크 농막과 완전히 통일된 세련된 모던 외관 (총 실사용 40평)',
      '절제형 액자창(통창X) + 석고보드 2겹 시공으로 빗소리·눈부심·겨울 난방비 동시 해결',
    ],
    cautions: [
      '반드시 GL+45cm 콘크리트 기초 + 아연도금 강재 + 150~200T 준불연 패널 + 외장 징크 덧댐 필수',
      '10~15년 주기로 창틀 실리콘 보수 및 지붕 점검 시 30~40년 이상 충분히 사용 가능',
    ],
  },
};

export const SEASON_SOLAR_DATA = {
  summer: {
    label: '하지 (6월)',
    maxAltitudeDeg: 75.5,
    sunriseHour: 5.2,
    sunsetHour: 19.9,
    description: '태양 고도가 높아 1.15m 깊은 처마가 남향 거실 직사광선을 효과적으로 차단합니다.',
  },
  equinox: {
    label: '춘·추분 (3·9월)',
    maxAltitudeDeg: 52.1,
    sunriseHour: 6.5,
    sunsetHour: 18.5,
    description: '부드러운 사광이 앞마당 수공간에 반사되어 거실 천장과 콘크리트 벽면을 밝힙니다.',
  },
  winter: {
    label: '동지 (12월)',
    maxAltitudeDeg: 28.7,
    sunriseHour: 7.7,
    sunsetHour: 17.2,
    description: '낮은 겨울 태양이 처마 아래를 통과해 남향 거실·안방 깊숙이 들어와 난방 부하를 줄입니다.',
  },
};

export function computeSunPosition(
  season: 'summer' | 'equinox' | 'winter',
  hour: number
): { altitudeDeg: number; azimuthDeg: number } {
  const latRad = (37.88 * Math.PI) / 180;
  const declDeg = season === 'summer' ? 23.44 : season === 'winter' ? -23.44 : 0;
  const declRad = (declDeg * Math.PI) / 180;
  const hourAngleDeg = (hour - 12.5) * 15;
  const haRad = (hourAngleDeg * Math.PI) / 180;

  const sinAlt =
    Math.sin(latRad) * Math.sin(declRad) +
    Math.cos(latRad) * Math.cos(declRad) * Math.cos(haRad);
  const altRad = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
  const altitudeDeg = (altRad * 180) / Math.PI;

  const cosAz =
    (Math.sin(declRad) - Math.sin(latRad) * sinAlt) /
    (Math.cos(latRad) * Math.cos(altRad) + 1e-6);
  let azDeg = (Math.acos(Math.max(-1, Math.min(1, cosAz))) * 180) / Math.PI;
  if (hourAngleDeg > 0) {
    azDeg = 360 - azDeg;
  }
  return { altitudeDeg, azimuthDeg: azDeg };
}

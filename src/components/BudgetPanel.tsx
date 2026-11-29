import React from 'react';
import {
  Calculator,
  Printer,
  CheckSquare,
  Square,
  Sparkles,
  TrendingDown,
  Wrench,
} from 'lucide-react';
import {
  BudgetToggleState,
  HOUSE_PYEONG,
  RECOMMENDED_DIY_IDS,
  calculateBudget,
  formatKrwMan,
} from '../data/budgetSpec';
import { ARCH_STYLE_SPECS } from '../data/siteSpec';
import { BudgetGrade, FunOptions, ViewerConfig } from '../types/architecture';

interface BudgetPanelProps {
  config: ViewerConfig;
  budgetState: BudgetToggleState;
  onUpdateConfig: (patch: Partial<ViewerConfig>) => void;
  onUpdateBudget: (patch: Partial<BudgetToggleState>) => void;
}

const CATEGORY_META: Record<
  'structure' | 'interior' | 'option' | 'civil' | 'permit' | 'tax',
  { title: string; color: string }
> = {
  structure: { title: '1. 기초 · 골조 · 지붕 · 단열 · 외장 · 창호 (건축 핵심 공종)', color: '#2c4a3e' },
  interior: { title: '2. 설비 · 전기 · 실내 마감 · 주방/가구 (셀프·직영 절감 구간)', color: '#0284c7' },
  option: { title: '3. 친환경 난방 · 다락 · 무장애 · 수공간 옵션', color: '#2563eb' },
  civil: { title: '4. 현장 토목 · 카포트 · 외부 주방 · 조경 (분리발주 추천)', color: '#d97706' },
  permit: { title: '5. 설계 · 인허가 · 가분할 · 기반 인입', color: '#7c3aed' },
  tax: { title: '6. 세금 · 등기 · 예비비', color: '#64748b' },
};

const ITEM_TOGGLE_KEY: Record<string, keyof BudgetToggleState> = {
  'east-retaining': 'eastRetainingWall',
  'carport-2car': 'carport2Car',
  'water-basin': 'waterBasin',
  'barrier-free': 'barrierFreePkg',
  'triple-lowe': 'tripleLowEUpgrade',
  'sunroom-glazing': 'sunroomGlazing',
  'landscape-fence': 'landscapeFence',
};

const FUN_ITEM_KEY: Record<string, keyof FunOptions> = {
  'fun-window-seat': 'windowSeat',
  'fun-dutch-door': 'dutchDoor',
  'fun-screen-porch': 'screenPorch',
  'fun-sauna': 'sauna',
  'fun-firepit-gamasot': 'firePitGamasot',
  'fun-rainwater-tank': 'rainwaterTank',
  'fun-vine-pergola': 'vinePergola',
};

export const BudgetPanel: React.FC<BudgetPanelProps> = ({
  config,
  budgetState,
  onUpdateConfig,
  onUpdateBudget,
}) => {
  const result = calculateBudget(
    config.structure,
    config.conversionPyeong,
    config.hasAttic,
    budgetState,
    config.archStyle,
    config.ecoHeating,
    config.hasOutdoorKitchen,
    config.hasWaterBasin,
    config.windowStyle,
    config.atticMode,
    config.funOptions
  );

  const handleToggleItem = (itemId: string) => {
    const funKey = FUN_ITEM_KEY[itemId];
    if (funKey) {
      onUpdateConfig({
        funOptions: {
          ...config.funOptions,
          [funKey]: !config.funOptions[funKey],
        },
      });
      return;
    }
    if (itemId === 'attic-ladder') {
      onUpdateConfig({ atticMode: config.atticMode === 'ladder' ? 'none' : 'ladder' });
      return;
    }
    if (itemId === 'attic-stargazing') {
      onUpdateConfig({ atticMode: config.atticMode === 'stair' ? 'none' : 'stair' });
      return;
    }
    if (itemId === 'outdoor-kitchen') {
      onUpdateConfig({ hasOutdoorKitchen: !config.hasOutdoorKitchen });
      return;
    }
    if (itemId === 'water-basin') {
      onUpdateConfig({ hasWaterBasin: !config.hasWaterBasin });
      return;
    }
    const key = ITEM_TOGGLE_KEY[itemId];
    if (key) {
      onUpdateBudget({ [key]: !budgetState[key] } as Partial<BudgetToggleState>);
    }
  };

  const handleToggleDiy = (e: React.MouseEvent, itemId: string) => {
    e.stopPropagation();
    onUpdateBudget({
      diyModes: {
        ...budgetState.diyModes,
        [itemId]: !budgetState.diyModes[itemId],
      },
    });
  };

  const handleApplyRecommendedDiy = () => {
    const allOn = RECOMMENDED_DIY_IDS.every((id) => budgetState.diyModes[id]);
    const next: Record<string, boolean> = { ...budgetState.diyModes };
    RECOMMENDED_DIY_IDS.forEach((id) => {
      next[id] = !allOn;
    });
    onUpdateBudget({ diyModes: next });
  };

  const categories: ('structure' | 'interior' | 'option' | 'civil' | 'permit' | 'tax')[] = [
    'structure',
    'interior',
    'option',
    'civil',
    'permit',
    'tax',
  ];

  const catTotals = categories.map((cat) => ({
    cat,
    ...CATEGORY_META[cat],
    sum: result.items
      .filter((i) => i.category === cat && i.enabled)
      .reduce((acc, i) => acc + i.effectiveMan, 0),
  }));

  const diffOpt = result.option2TotalMan - result.option1TotalMan;
  const activeRecommendedDiy = RECOMMENDED_DIY_IDS.every((id) => budgetState.diyModes[id]);

  return (
    <div className="budget-wrap">
      <div className="budget-inner">
        {/* Top Summary Banner */}
        <div className="budget-hero">
          <div className="budget-hero-left">
            <div className="budget-eyebrow">
              <Calculator size={15} />
              <span>포천 화현리 510-3 공종별 상세 내역서 & 셀프·직영 절감 시뮬레이터</span>
            </div>
            <h2>
              예상 총 사업비 <span>{formatKrwMan(result.totalMan)}</span>
            </h2>
            <p>
              스타일: {ARCH_STYLE_SPECS[config.archStyle].shortLabel} · 본채{' '}
              {config.archStyle === 'geniusPavilion' ? '23.4' : HOUSE_PYEONG}평
              {config.hasAttic ? ' + 별자리 다락 5.5평' : ''} · 대지 전용 {config.conversionPyeong}평
              {result.totalDiySavedMan > 0
                ? ` · 셀프/직영 절감 -${formatKrwMan(result.totalDiySavedMan)} 적용 중!`
                : ''}
            </p>
          </div>
          <div className="budget-hero-actions">
            <button
              className={`diy-preset-btn ${activeRecommendedDiy ? 'active' : ''}`}
              onClick={handleApplyRecommendedDiy}
            >
              <Wrench size={14} />
              <span>
                {activeRecommendedDiy ? '추천 셀프·직영 해제' : '추천 셀프·직영 일괄 적용'}
              </span>
            </button>
            <button className="print-btn" onClick={() => window.print()}>
              <Printer size={14} />
              <span>내역서 PDF 저장</span>
            </button>
          </div>
        </div>

        {/* Grade & Contingency Quick Bar + 1안 vs 2안 Comparison */}
        <div className="budget-summary-grid">
          <div className="budget-kpi-card">
            <span className="kpi-label">3안 (주거용 조립식 · 29.8평 최대)</span>
            <strong className={config.structure === 'option3' ? 'kpi-val active' : 'kpi-val'}>
              {formatKrwMan(result.option3TotalMan)}
            </strong>
            <button
              className={config.structure === 'option3' ? 'kpi-btn active' : 'kpi-btn'}
              onClick={() => onUpdateConfig({ structure: 'option3' })}
            >
              {config.structure === 'option3' ? '현재 선택 중' : '3안(최대·최저가) 전환'}
            </button>
          </div>

          <div className="budget-kpi-card">
            <span className="kpi-label">1안 (경량목구조) / 2안 (RC)</span>
            <strong className="kpi-val" style={{ fontSize: 13.5 }}>
              1안 {formatKrwMan(result.option1TotalMan)}
            </strong>
            <span className="kpi-sub">2안 {formatKrwMan(result.option2TotalMan)}</span>
            <div className="segmented-control" style={{ marginTop: 4 }}>
              <button
                className={config.structure === 'option1' ? 'active' : ''}
                onClick={() => onUpdateConfig({ structure: 'option1' })}
              >
                1안
              </button>
              <button
                className={config.structure === 'option2' ? 'active' : ''}
                onClick={() => onUpdateConfig({ structure: 'option2' })}
              >
                2안
              </button>
            </div>
          </div>

          <div className="budget-kpi-card">
            <span className="kpi-label">자재 등급 · 예비비 조절</span>
            <div className="segmented-control three" style={{ marginTop: 4 }}>
              {(
                [
                  { id: 'economy', label: '실속형(-10%)' },
                  { id: 'standard', label: '표준형' },
                  { id: 'premium', label: '고급형(+14%)' },
                ] as { id: BudgetGrade; label: string }[]
              ).map((g) => (
                <button
                  key={g.id}
                  className={budgetState.grade === g.id ? 'active' : ''}
                  onClick={() => onUpdateBudget({ grade: g.id })}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <div className="budget-slider-row">
              <span>예비비 비율: {budgetState.contingencyPct}%</span>
              <input
                type="range"
                min={0}
                max={15}
                step={1}
                value={budgetState.contingencyPct}
                onChange={(e) => onUpdateBudget({ contingencyPct: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="budget-kpi-card saving">
            <span className="kpi-label">
              <TrendingDown size={13} /> 셀프·직영 + 가분할 절감액
            </span>
            <strong className="kpi-val" style={{ color: '#15803d' }}>
              총 {(result.totalDiySavedMan + result.farmlandTaxSavedMan).toLocaleString()}만 원 절감
            </strong>
            <span className="kpi-sub">
              셀프·직영 {result.totalDiySavedMan.toLocaleString()}만 + 가분할 농지부담금{' '}
              {result.farmlandTaxSavedMan.toLocaleString()}만 절감
            </span>
          </div>
        </div>

        {/* Under-100M Ultra-Budget Alternative Comparison Card */}
        <div className="budget-alt-banner">
          <div className="budget-alt-left">
            <span className="alt-tag">1억 이하 초절약 대안</span>
            <strong>15~16평 공장 표준 모듈러 본채 + 기존 10평 농막 별채 연계 (체감 26평)</strong>
            <p>
              본채 15~16평 표준형 모듈러(약 7,200만) + 최소 90평 가분할·인허가·인입(약 2,200만) + 연결 데크(약 400만) · 기존 10평 농막을 손님방·서재로 활용해 정식 주택(전입신고 가능)을 1억 미만으로 구현
            </p>
          </div>
          <div className="budget-alt-right">
            <span className="alt-price-label">예상 총사업비</span>
            <strong className="alt-price">약 9,000만 ~ 9,900만 원</strong>
            <span className="alt-diff">
              현재 안 대비 약 {formatKrwMan(Math.max(0, result.totalMan - 9500))} 절감
            </span>
          </div>
        </div>

        {/* Stacked Category Share Bar */}
        <div className="budget-bar-section">
          <div className="stacked-bar">
            {catTotals.map((c) => {
              const pct = result.totalMan > 0 ? (c.sum / result.totalMan) * 100 : 0;
              if (pct <= 0) return null;
              return (
                <div
                  key={c.cat}
                  style={{ width: `${pct}%`, background: c.color }}
                  title={`${c.title}: ${formatKrwMan(c.sum)} (${pct.toFixed(1)}%)`}
                />
              );
            })}
          </div>
          <div className="stacked-legend">
            {catTotals.map((c) => (
              <div key={c.cat} className="legend-item">
                <span className="legend-dot" style={{ background: c.color }} />
                <span>
                  {c.title.replace(/^\d+\.\s*/, '').split('(')[0].trim()}:{' '}
                  <strong>{formatKrwMan(c.sum)}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed WBS Trade Table Grouped by Category */}
        <div className="budget-groups">
          {categories.map((cat) => {
            const catItems = result.items.filter((i) => i.category === cat);
            const catSum = catItems
              .filter((i) => i.enabled)
              .reduce((acc, i) => acc + i.effectiveMan, 0);
            return (
              <div key={cat} className="budget-group-card">
                <div className="budget-group-header">
                  <h4>
                    <span className="legend-dot" style={{ background: CATEGORY_META[cat].color }} />
                    {CATEGORY_META[cat].title}
                  </h4>
                  <strong className="mono">{formatKrwMan(catSum)}</strong>
                </div>

                <div className="budget-rows">
                  {catItems.map((item) => {
                    const canDiy = item.diyAmountMan !== undefined;
                    const potentialSave = canDiy ? item.amountMan - (item.diyAmountMan ?? item.amountMan) : 0;
                    return (
                      <div
                        key={item.id}
                        className={`budget-row ${item.enabled ? '' : 'disabled'} ${
                          item.optional ? 'clickable' : ''
                        } ${item.isDiy ? 'diy-active' : ''}`}
                        onClick={() => item.optional && handleToggleItem(item.id)}
                      >
                        <div className="budget-row-check">
                          {item.optional ? (
                            item.enabled ? (
                              <CheckSquare size={16} color="#2c4a3e" />
                            ) : (
                              <Square size={16} color="#94a3b8" />
                            )
                          ) : (
                            <span className="req-badge">필수</span>
                          )}
                        </div>
                        <div className="budget-row-info">
                          <div className="budget-row-title">
                            <strong>{item.name}</strong>
                            {(item.linkedTo === 'attic' || item.linkedTo === 'outdoorKitchen') && (
                              <span className="sync-badge">
                                <Sparkles size={11} /> 3D 연동
                              </span>
                            )}
                            {canDiy && item.enabled && (
                              <button
                                className={`diy-chip ${item.isDiy ? 'active' : ''}`}
                                onClick={(e) => handleToggleDiy(e, item.id)}
                                title={item.diyNote}
                              >
                                <Wrench size={10} />
                                <span>
                                  {item.isDiy
                                    ? `셀프/직영 적용 (-${potentialSave.toLocaleString()}만)`
                                    : `셀프/직영 가능 (-${potentialSave.toLocaleString()}만)`}
                                </span>
                              </button>
                            )}
                          </div>
                          <div className="budget-row-note">{item.unitNote}</div>
                          {item.isDiy && item.diyNote ? (
                            <div className="budget-row-tip" style={{ color: '#15803d', fontWeight: 600 }}>
                              🔧 {item.diyNote}
                            </div>
                          ) : (
                            item.tip && <div className="budget-row-tip">💡 {item.tip}</div>
                          )}
                        </div>
                        <div className="budget-row-amount mono">
                          {item.enabled ? (
                            <div className="amount-stack">
                              {item.isDiy && (
                                <span className="strike-amount">{formatKrwMan(item.amountMan)}</span>
                              )}
                              <span style={item.isDiy ? { color: '#15803d' } : undefined}>
                                {formatKrwMan(item.effectiveMan)}
                              </span>
                            </div>
                          ) : (
                            '제외됨'
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <p className="budget-disclaimer">
          ※ 공종별 금액은 2026년 경기도 포천 단독주택 표준 실행단가 기준 기획 추정치입니다. <strong>기초·골조·지붕방수·단열·설비</strong>는 하자 방지를 위해 전문팀 시공을 권장하며, <strong>조명·주방/붙박이 가구·도배/페인트·카포트·외부주방·조경</strong>은 셀프·직영 분리발주 시 가장 안전하게 예산을 절감할 수 있습니다.
        </p>
      </div>
    </div>
  );
};

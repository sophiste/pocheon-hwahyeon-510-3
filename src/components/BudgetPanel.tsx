import React from 'react';
import { Calculator, Printer, CheckSquare, Square, Sparkles, TrendingDown } from 'lucide-react';
import {
  BudgetToggleState,
  HOUSE_PYEONG,
  calculateBudget,
  formatKrwMan,
} from '../data/budgetSpec';
import { BudgetGrade, ViewerConfig } from '../types/architecture';

interface BudgetPanelProps {
  config: ViewerConfig;
  budgetState: BudgetToggleState;
  onUpdateConfig: (patch: Partial<ViewerConfig>) => void;
  onUpdateBudget: (patch: Partial<BudgetToggleState>) => void;
}

const CATEGORY_META: Record<
  'structure' | 'option' | 'civil' | 'permit' | 'tax',
  { title: string; color: string }
> = {
  structure: { title: '1. 본채 신축 골조·마감', color: '#2c4a3e' },
  option: { title: '2. 안도 디자인 · 고단열 · 무장애 · 다락 옵션', color: '#2563eb' },
  civil: { title: '3. 현장 토목 · 카포트 · 외부 공종', color: '#d97706' },
  permit: { title: '4. 설계 · 인허가 · 가분할 · 기반 인입', color: '#7c3aed' },
  tax: { title: '5. 세금 · 등기 · 예비비', color: '#64748b' },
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
    config.hasOutdoorKitchen
  );

  const handleToggleItem = (itemId: string) => {
    if (itemId === 'attic-stargazing') {
      onUpdateConfig({ hasAttic: !config.hasAttic });
      return;
    }
    if (itemId === 'outdoor-kitchen') {
      onUpdateConfig({ hasOutdoorKitchen: !config.hasOutdoorKitchen });
      return;
    }
    const key = ITEM_TOGGLE_KEY[itemId];
    if (key) {
      onUpdateBudget({ [key]: !budgetState[key] } as Partial<BudgetToggleState>);
    }
  };

  const categories: ('structure' | 'option' | 'civil' | 'permit' | 'tax')[] = [
    'structure',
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
      .reduce((acc, i) => acc + i.amountMan, 0),
  }));

  const diffOpt = result.option2TotalMan - result.option1TotalMan;

  return (
    <div className="budget-wrap">
      <div className="budget-inner">
        {/* Top Summary Banner */}
        <div className="budget-hero">
          <div className="budget-hero-left">
            <div className="budget-eyebrow">
              <Calculator size={15} />
              <span>포천 화현리 510-3 항목별 실시간 건축 예산 시뮬레이터</span>
            </div>
            <h2>
              예상 총 사업비 <span>{formatKrwMan(result.totalMan)}</span>
            </h2>
            <p>
              본채 {HOUSE_PYEONG}평{config.hasAttic ? ' + 별자리 다락 5.5평' : ''} · 대지 전용 {config.conversionPyeong}평 기준 (토지 매입비 및 기존 10평 농막 비용 제외)
            </p>
          </div>
          <div className="budget-hero-actions">
            <button className="print-btn" onClick={() => window.print()}>
              <Printer size={14} />
              <span>예산표 인쇄 / PDF 저장</span>
            </button>
          </div>
        </div>

        {/* Grade & Contingency Quick Bar + 1안 vs 2안 Comparison */}
        <div className="budget-summary-grid">
          <div className="budget-kpi-card">
            <span className="kpi-label">1안 (경량목구조 + 콘크리트 포인트)</span>
            <strong className={config.structure === 'option1' ? 'kpi-val active' : 'kpi-val'}>
              {formatKrwMan(result.option1TotalMan)}
            </strong>
            <button
              className={config.structure === 'option1' ? 'kpi-btn active' : 'kpi-btn'}
              onClick={() => onUpdateConfig({ structure: 'option1' })}
            >
              {config.structure === 'option1' ? '현재 선택 중' : '1안으로 전환'}
            </button>
          </div>

          <div className="budget-kpi-card">
            <span className="kpi-label">2안 (RC 노출 콘크리트 + 실내 원목)</span>
            <strong className={config.structure === 'option2' ? 'kpi-val active' : 'kpi-val'}>
              {formatKrwMan(result.option2TotalMan)}
            </strong>
            <button
              className={config.structure === 'option2' ? 'kpi-btn active' : 'kpi-btn'}
              onClick={() => onUpdateConfig({ structure: 'option2' })}
            >
              {config.structure === 'option2'
                ? '현재 선택 중'
                : `2안으로 전환 (+${formatKrwMan(diffOpt)})`}
            </button>
          </div>

          <div className="budget-kpi-card">
            <span className="kpi-label">마감 등급 · 예비비 조절</span>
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
              <TrendingDown size={13} /> 가분할 전략 절감 효과
            </span>
            <strong className="kpi-val" style={{ color: '#15803d' }}>
              약 {result.farmlandTaxSavedMan.toLocaleString()}만 원 절감
            </strong>
            <span className="kpi-sub">
              300평 전체 전용 대비 대지 {config.conversionPyeong}평만 전용하여 농지보전부담금 및 향후 보유세 절감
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
                  {c.title.replace(/^\d+\.\s*/, '')}: <strong>{formatKrwMan(c.sum)}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Itemized Table Grouped by Category */}
        <div className="budget-groups">
          {categories.map((cat) => {
            const catItems = result.items.filter((i) => i.category === cat);
            const catSum = catItems
              .filter((i) => i.enabled)
              .reduce((acc, i) => acc + i.amountMan, 0);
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
                  {catItems.map((item) => (
                    <div
                      key={item.id}
                      className={`budget-row ${item.enabled ? '' : 'disabled'} ${item.optional ? 'clickable' : ''}`}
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
                              <Sparkles size={11} /> 3D 뷰어 연동
                            </span>
                          )}
                        </div>
                        <div className="budget-row-note">{item.unitNote}</div>
                        {item.tip && <div className="budget-row-tip">💡 {item.tip}</div>}
                      </div>
                      <div className="budget-row-amount mono">
                        {item.enabled ? formatKrwMan(item.amountMan) : '제외됨'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p className="budget-disclaimer">
          ※ 위 금액은 2026년 경기도 포천 지역 단독주택 표준 단가 기준의 기획 단계 추정 예산(VAT 별도/포함 여부는 시공사 계약 조건에 따라 상이)이며, 실제 지반 조사·실시설계·시공사 견적에 따라 ±10~15% 변동될 수 있습니다.
        </p>
      </div>
    </div>
  );
};

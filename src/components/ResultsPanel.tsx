import { StormDamageResult } from '../logic/stormDamageCalculations';
interface ResultsPanelProps { result: StormDamageResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const bg = result.repairCostHigh <= 10000 ? 'var(--color-positive)' : 'var(--color-negative)';
    return (
        <div className="results-panel" style={{ background: bg }}>
            <h2>Estimated Storm Damage Repair Cost</h2>
            <div className="hero-number">{fmt(result.repairCostLow)} – {fmt(result.repairCostHigh)}</div>
            <div className="hero-label">total estimated repair cost</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.outOfPocket)}</div><div className="stat-label">Out of Pocket</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.timelineWeeks} wks</div><div className="stat-label">Repair Timeline</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.avgClaimAmount)}</div><div className="stat-label">Avg Claim</div></div>
            </div>
        </div>
    );
}

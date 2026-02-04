import { StormDamageResult, StormDamageInput } from '../logic/stormDamageCalculations';
interface Props { result: StormDamageResult; inputs: StormDamageInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const damageLabels: Record<string, string> = { roof: 'Roof', siding: 'Siding', windows: 'Windows', flooding: 'Flooding' };
    const severityLabels: Record<string, string> = { minor: 'Minor', moderate: 'Moderate', major: 'Major', severe: 'Severe' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Damage Type</td><td style={{ textAlign: 'right' }}>{damageLabels[inputs.damageType]}</td></tr>
                <tr><td>Severity Level</td><td style={{ textAlign: 'right' }}>{severityLabels[inputs.severity]}</td></tr>
                <tr><td>Insurance Coverage</td><td style={{ textAlign: 'right' }}>{inputs.insurance === 'yes' ? 'Yes' : 'No'}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Total Repair Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.repairCostLow)} – {fmt(result.repairCostHigh)}</td></tr>
                {result.insuranceCoverage > 0 && <tr><td>Insurance Covers</td><td style={{ textAlign: 'right' }}>{fmt(result.insuranceCoverage)}</td></tr>}
                <tr><td>Repair Timeline</td><td style={{ textAlign: 'right' }}>{result.timelineWeeks} weeks</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.outOfPocket <= 5000 ? 'var(--color-positive)' : 'var(--color-negative)' }}><td>Your Out of Pocket</td><td style={{ textAlign: 'right' }}>{fmt(result.outOfPocket)}</td></tr>
            </tbody></table>
        </div>
    );
}

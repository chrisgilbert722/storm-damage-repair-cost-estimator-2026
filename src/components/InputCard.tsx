import { StormDamageInput } from '../logic/stormDamageCalculations';
interface Props { inputs: StormDamageInput; onInputChange: (inputs: Partial<StormDamageInput>) => void; }
export default function InputCard({ inputs, onInputChange }: Props) {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Damage Information</h2>
            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="damageType">Damage Type</label>
                    <select id="damageType" value={inputs.damageType} onChange={e => onInputChange({ damageType: e.target.value as StormDamageInput['damageType'] })}>
                        <option value="roof">Roof Damage</option><option value="siding">Siding Damage</option><option value="windows">Window Damage</option><option value="flooding">Flooding/Water Damage</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="severity">Damage Severity</label>
                    <select id="severity" value={inputs.severity} onChange={e => onInputChange({ severity: e.target.value as StormDamageInput['severity'] })}>
                        <option value="minor">Minor (cosmetic)</option><option value="moderate">Moderate (partial repair)</option><option value="major">Major (significant repair)</option><option value="severe">Severe (full replacement)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="homeSize">Home Size</label>
                    <select id="homeSize" value={inputs.homeSize} onChange={e => onInputChange({ homeSize: e.target.value as StormDamageInput['homeSize'] })}>
                        <option value="small">Small (under 1,500 sq ft)</option><option value="medium">Medium (1,500-2,500 sq ft)</option><option value="large">Large (2,500+ sq ft)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="insurance">Insurance Coverage</label>
                    <select id="insurance" value={inputs.insurance} onChange={e => onInputChange({ insurance: e.target.value as StormDamageInput['insurance'] })}>
                        <option value="no">No Coverage</option><option value="yes">Yes (homeowners policy)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="region">Region Type</label>
                    <select id="region" value={inputs.region} onChange={e => onInputChange({ region: e.target.value as StormDamageInput['region'] })}>
                        <option value="standard">Standard</option><option value="storm-prone">Storm-Prone (coastal, tornado alley)</option>
                    </select>
                </div>
            </div>
        </div>
    );
}

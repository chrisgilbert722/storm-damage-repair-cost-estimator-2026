export interface StormDamageInput {
    damageType: 'roof' | 'siding' | 'windows' | 'flooding';
    severity: 'minor' | 'moderate' | 'major' | 'severe';
    homeSize: 'small' | 'medium' | 'large';
    insurance: 'no' | 'yes';
    region: 'standard' | 'storm-prone';
}

export interface StormDamageResult {
    repairCostLow: number;
    repairCostHigh: number;
    outOfPocket: number;
    insuranceCoverage: number;
    timelineWeeks: string;
    avgClaimAmount: number;
}

export const defaultValues: StormDamageInput = {
    damageType: 'roof',
    severity: 'moderate',
    homeSize: 'medium',
    insurance: 'yes',
    region: 'standard'
};

export function calculateStormDamage(input: StormDamageInput): StormDamageResult {
    const baseCosts: Record<string, Record<string, number>> = {
        roof: { minor: 1500, moderate: 8000, major: 15000, severe: 25000 },
        siding: { minor: 1000, moderate: 5000, major: 12000, severe: 20000 },
        windows: { minor: 800, moderate: 3000, major: 8000, severe: 15000 },
        flooding: { minor: 2500, moderate: 12000, major: 30000, severe: 60000 }
    };
    const sizeMultiplier: Record<string, number> = { small: 0.75, medium: 1.0, large: 1.4 };
    const regionMultiplier: Record<string, number> = { standard: 1.0, 'storm-prone': 1.25 };
    const timelines: Record<string, string> = { minor: '1-2', moderate: '2-4', major: '4-8', severe: '8-16' };

    const baseCost = baseCosts[input.damageType][input.severity];
    const adjustedCost = baseCost * sizeMultiplier[input.homeSize] * regionMultiplier[input.region];

    const repairCostLow = Math.round(adjustedCost * 0.85);
    const repairCostHigh = Math.round(adjustedCost * 1.15);

    // Insurance typically covers 80% after deductible ($1000-$2500)
    const deductible = input.severity === 'minor' ? 1000 : input.severity === 'moderate' ? 1500 : 2000;
    const coveragePercent = input.insurance === 'yes' ? 0.80 : 0;
    const insuranceCoverage = Math.round(Math.max(0, adjustedCost * coveragePercent - deductible));
    const outOfPocket = Math.round(adjustedCost - insuranceCoverage);

    const avgClaimAmount = 12000;
    const timelineWeeks = timelines[input.severity];

    return {
        repairCostLow,
        repairCostHigh,
        outOfPocket,
        insuranceCoverage,
        timelineWeeks,
        avgClaimAmount
    };
}

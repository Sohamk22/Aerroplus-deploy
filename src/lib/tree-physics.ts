export function calculateTreePhysics({ numUnits }: { numUnits: number }) {
  const airflowPerUnitM3h = 15_000;
  const operatingHoursPerDay = 18;
  const uptime = 0.9;
  const inletPm25Ugm3 = 160;
  const filterEfficiency = 0.85;

  const volume = numUnits * airflowPerUnitM3h * operatingHoursPerDay * uptime;
  const massKg = volume * inletPm25Ugm3 * filterEfficiency / 1_000_000_000;

  return {
    dailyAirVolumeM3: Math.round(volume),
    dailyPm25RemovedKg: Number(massKg.toFixed(2)),
  };
}

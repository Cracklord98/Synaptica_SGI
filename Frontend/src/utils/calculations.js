import dayjs from "dayjs";

/**
 * Recalculates extra hours and amounts based on whether the 2026 Labor Reform is active.
 * 
 * Pre-Reforma (Ley 50):
 * - diurnalEnd: 21:00 (9:00 PM)
 * - diurnalStart: 06:00 (6:00 AM)
 * - divisor: 220
 * - holiday diurnal multiplier: 2.0
 * - holiday nocturnal multiplier: 2.5
 * 
 * Post-Reforma (2026):
 * - diurnalEnd: 19:00 (7:00 PM)
 * - diurnalStart: 06:00 (6:00 AM)
 * - divisor: 210/220 dynamic based on date (>= 2026-07-15 is 210, < is 220)
 * - holiday diurnal multiplier: 2.15
 * - holiday nocturnal multiplier: 2.65
 */
export const calculateHoursAndAmount = (record, isReforma) => {
  const startTimeStr = record.startTime; // e.g. "18:00:00"
  const endTimeStr = record.endTime;     // e.g. "22:00:00"
  const dateStr = record.date;           // e.g. "2026-05-22"
  const salary = parseFloat(record.salary || record.employee?.salary || 1500000); // Fallback to SMMLV

  // Parse time to minutes
  const [sh, sm] = startTimeStr.split(":").map(Number);
  const [eh, em] = endTimeStr.split(":").map(Number);
  const startMin = sh * 60 + sm;
  let endMin = eh * 60 + em;
  if (endMin <= startMin) {
    endMin += 24 * 60; // Crosses midnight
  }

  // Pre-Reforma vs Post-Reforma config
  const diurnalStart = 6 * 60; // 06:00
  const diurnalEnd = isReforma ? 19 * 60 : 21 * 60; // 19:00 vs 21:00

  // Multipliers
  const diurnalMultiplier = 1.25;
  const nocturnalMultiplier = 1.75;
  const diurnalHolidayMultiplier = isReforma ? 2.15 : 2.0;
  const nocturnalHolidayMultiplier = isReforma ? 2.65 : 2.5;

  // Divisor
  let divisor = 220;
  if (isReforma) {
    const recordDate = dayjs(dateStr);
    const july15_2026 = dayjs("2026-07-15");
    divisor = recordDate.isAfter(july15_2026) || recordDate.isSame(july15_2026, "day") ? 210 : 220;
  }

  // Determine if holiday or Sunday
  const dateObj = dayjs(dateStr);
  const isSunday = dateObj.day() === 0;
  // If the record has diurnalHoliday/nocturnalHoliday in database, or is Sunday, treat as holiday
  const isHoliday = isSunday || (parseFloat(record.diurnalHoliday) > 0 || parseFloat(record.nocturnalHoliday) > 0);

  let diurnal = 0;
  let nocturnal = 0;
  let diurnalHoliday = 0;
  let nocturnalHoliday = 0;

  // Process minute by minute
  for (let m = startMin; m < endMin; m++) {
    const currentMinOfDay = m % (24 * 60);
    const isDiurnal = currentMinOfDay >= diurnalStart && currentMinOfDay < diurnalEnd;
    
    if (isDiurnal) {
      if (isHoliday) {
        diurnalHoliday += 1;
      } else {
        diurnal += 1;
      }
    } else {
      if (isHoliday) {
        nocturnalHoliday += 1;
      } else {
        nocturnal += 1;
      }
    }
  }

  // Convert minutes to hours
  diurnal = Math.round((diurnal / 60) * 100) / 100;
  nocturnal = Math.round((nocturnal / 60) * 100) / 100;
  diurnalHoliday = Math.round((diurnalHoliday / 60) * 100) / 100;
  nocturnalHoliday = Math.round((nocturnalHoliday / 60) * 100) / 100;

  const totalHours = Math.round((diurnal + nocturnal + diurnalHoliday + nocturnalHoliday) * 100) / 100;
  const hourlyRate = salary / divisor;

  const diurnalAmount = Math.round(diurnal * hourlyRate * diurnalMultiplier * 100) / 100;
  const nocturnalAmount = Math.round(nocturnal * hourlyRate * nocturnalMultiplier * 100) / 100;
  const diurnalHolidayAmount = Math.round(diurnalHoliday * hourlyRate * diurnalHolidayMultiplier * 100) / 100;
  const nocturnalHolidayAmount = Math.round(nocturnalHoliday * hourlyRate * nocturnalHolidayMultiplier * 100) / 100;

  const totalAmount = Math.round((diurnalAmount + nocturnalAmount + diurnalHolidayAmount + nocturnalHolidayAmount) * 100) / 100;

  return {
    diurnal,
    nocturnal,
    diurnalHoliday,
    nocturnalHoliday,
    extraHours: totalHours,
    diurnalAmount,
    nocturnalAmount,
    diurnalHolidayAmount,
    nocturnalHolidayAmount,
    totalAmount,
  };
};

/**
 * Open formula helpers for ClipMint AI & QuickNova AI.
 */

/**
 * Convert annual salary to an hourly rate.
 * @param {number} annual - Annual compensation amount.
 * @param {number} [hoursPerWeek=40] - Working hours per week.
 * @param {number} [weeks=52] - Working weeks per year.
 * @returns {number} Hourly rate.
 */
export function salaryToHourly(annual, hoursPerWeek = 40, weeks = 52) {
  if (!Number.isFinite(annual) || hoursPerWeek <= 0 || weeks <= 0) {
    throw new RangeError('Invalid salary, hoursPerWeek, or weeks input');
  }
  return annual / (hoursPerWeek * weeks);
}

/**
 * Convert linear RMS audio amplitude to decibels full scale (dBFS).
 * Default silence threshold reference is -38 dB.
 * @param {number} rms - Linear RMS value (typically 0..1).
 * @returns {number} Amplitude in dB.
 */
export function rmsToDecibels(rms) {
  const floor = 1e-12;
  return 20 * Math.log10(Math.max(rms, floor));
}

// Tide clock: fog state + seconds to next shift, drawn as a physical deck dial.
import { TIDES } from './config.js';
export const tideName = t => TIDES[t % 8];
export function nextShift(t){ return Math.max(0.1, 8 - (t % 8)); }

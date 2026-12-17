// The decision: BANK $180 safe in the purser's safe, or CARRY $360 to the gangway and lose it all to one bell.
import { BANK, CARRY } from './config.js';
export function settle(choice, caught){
  if (choice === 'bank') return { paid: BANK, lost: 0, line: `Banked $${BANK} safe. The ferry never knew.` };
  if (caught) return { paid: 0, lost: CARRY, line: `One bell — the $${CARRY} carry is gone.` };
  return { paid: CARRY, lost: 0, line: `Carried $${CARRY} past every lantern. Double, unseen.` };
}

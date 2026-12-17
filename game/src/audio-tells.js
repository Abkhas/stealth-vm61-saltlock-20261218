// Sound tells locate wardens: boots, keys, lantern, collar — rings + label in-world.
export const tellFor = w => w.tell;
export function ringRadius(t, phase){ return 14 + ((t*26 + phase*40) % 46); }

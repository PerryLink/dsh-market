/**
 * Filters yanked packages out of the market index on Kill-Switch activation.
 * @param {{ name: string, version: string }[] | undefined} entries
 * @param {{ name: string, version: string }[] | undefined} yankedList
 */
export function filterMarketIndexWithKillSwitch(entries, yankedList) {
  const yankedSet = new Set((yankedList || []).map((y) => `${y.name}@${y.version}`));
  const active = [];
  const blocked = [];
  for (const e of entries || []) {
    if (yankedSet.has(`${e.name}@${e.version}`)) blocked.push(e);
    else active.push(e);
  }
  return { active, blocked };
}

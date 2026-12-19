import test from 'node:test';
import assert from 'node:assert/strict';
import { filterMarketIndexWithKillSwitch } from './v2-market-yank.mjs';

test('filterMarketIndexWithKillSwitch blocks yanked package versions', () => {
  const res = filterMarketIndexWithKillSwitch(
    [
      { name: 'a', version: '1.0.0' },
      { name: 'b', version: '2.0.0' },
    ],
    [{ name: 'b', version: '2.0.0' }],
  );
  assert.equal(res.active.length, 1);
  assert.equal(res.blocked.length, 1);
});

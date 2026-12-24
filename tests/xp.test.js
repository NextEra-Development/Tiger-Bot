'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { requiredXP, levelForXP } = require('../utils/xp');

describe('XP level formula', () => {
  it('uses squared level thresholds for levels 1-5', () => {
    // requiredXP(level) is the cumulative XP needed to reach level+1.
    // Base 100, then each level i adds 5*i**2 + 50*i + 100.
    assert.deepStrictEqual([0, 1, 2, 3, 4, 5].map(requiredXP), [100, 255, 475, 770, 1150, 1625]);
  });

  it('maps cumulative XP to the matching level', () => {
    assert.equal(levelForXP(0), 0);
    assert.equal(levelForXP(99), 0);
    assert.equal(levelForXP(100), 1);
    assert.equal(levelForXP(254), 1);
    assert.equal(levelForXP(255), 2);
    assert.equal(levelForXP(474), 2);
    assert.equal(levelForXP(475), 3);
    assert.equal(levelForXP(770), 4);
    assert.equal(levelForXP(1150), 5);
    assert.equal(levelForXP(1624), 5);
  });
});

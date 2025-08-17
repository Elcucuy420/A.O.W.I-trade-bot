import assert from 'assert'
import { validateAndScore } from '../src/engine/validator.js'
import cfg from '../config/aowi.json' assert { type: 'json' }

const ohlcvByTF = { M5: [] }
const candidates = [{ timestamp: '2025-08-15', window: 'M5', action: 'BUY', entry: 3338 }]

const out = validateAndScore(ohlcvByTF, candidates, cfg)
assert(out[0].score >= 0)
console.log("Test passed: score generated")

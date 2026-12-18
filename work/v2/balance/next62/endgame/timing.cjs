'use strict'
// 6.2 keeps the 6.0 time model. Only the measured per-game pacing and action
// counts change. Keep actions, events and activities in separate timing buckets.
const {time60}=require('../../next60/endgame/timing.cjs')
module.exports={time62:r=>time60({...r,audit60:r.audit62})}

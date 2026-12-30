import test from 'node:test'
import assert from 'node:assert/strict'
import * as model from './engine.mjs'
test('held-out target does not affect coefficients',()=>{const a=model.example(),first=model.audit(a,30,2);a.at(-1)[1]+=99;assert.equal(first.beta,model.audit(a,30,2).beta)})
test('penalty reduces slope',()=>assert.ok(model.audit(model.example(),30,1).beta>model.audit(model.example(),30,99).beta))
test('requires holdout rows',()=>assert.throws(()=>model.audit([],3,1)))

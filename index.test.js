const test = require('node:test')
const assert = require('node:assert/strict')
const {checkLook} = require('./index')
const items = ['top','bottom','shoe','one','layer','accessory','shoe'].map((role,i)=>({id:String(i),role,available:true}))
items.push({id:'7', role:'one', available:false})
for (const [title, ids, errors] of [
  ['separates','012',[]],['one piece','32',[]],['outerwear','4325',[]],
  ['duplicate','322',['DUPLICATE']],['missing shoe','3',['SHOES']],
  ['empty','',['BASE','SHOES']],['mixed bases','3012',['BASE']],
  ['two pairs','326',['SHOES']],['missing inventory','82',['BASE','UNAVAILABLE']],
  ['unavailable','72',['BASE','UNAVAILABLE']]
]) test(title,()=>assert.deepEqual(checkLook(items,[...ids]),{ok:!errors.length, errors}))
test('shoes optional',()=>assert.ok(checkLook(items,['3'],{requireShoes:false}).ok))
test('duplicate inventory ID',()=>assert.throws(()=>checkLook([...items,items[0]],[]),TypeError))
test('malformed item',()=>assert.throws(()=>checkLook([{id:'a',role:'one'}],[]),TypeError))
test('selection stays unchanged',()=>assert.ok(checkLook(items,Object.freeze(['2','3'])).ok))

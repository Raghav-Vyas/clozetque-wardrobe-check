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
test('invalid selection ID',()=>assert.throws(()=>checkLook(items,['']),TypeError))
test('unknown item is unavailable',()=>assert.deepEqual(
  checkLook(items,['unknown','3']),
  {ok:false,errors:['SHOES','UNAVAILABLE']}
))
test('optional shoes with complete one piece',()=>assert.deepEqual(
  checkLook(items,['3'],{requireShoes:false}),
  {ok:true,errors:[]}
))
test('two pairs remain invalid when shoes are optional',()=>assert.deepEqual(
  checkLook(items,['2','6'],{requireShoes:false}),
  {ok:false,errors:['BASE','SHOES']}
))
test('invalid requireShoes option',()=>assert.throws(
  ()=>checkLook(items,['3'],{requireShoes:'false'}),
  {name:'TypeError',message:'Invalid options'}
))
test('inventory and selection must be arrays',()=>{
  assert.throws(()=>checkLook(null,[]),TypeError)
  assert.throws(()=>checkLook(items,null),TypeError)
})
test('inventory remains unchanged',()=>{
  const frozenInventory=Object.freeze(items.map(row=>Object.freeze({...row})))
  assert.ok(checkLook(frozenInventory,['2','3','4','5']).ok)
})

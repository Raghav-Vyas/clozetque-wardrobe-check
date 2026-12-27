'use strict'
// The host has already filtered inventory for the current viewer.
function checkLook(inventory, ids, options = {}) {
  const valid = id => typeof id === 'string' && id.length > 0 && id.trim() === id
  const roles = new Set(['top','bottom','one','shoe','layer','accessory'])
  if (!Array.isArray(inventory) || !Array.isArray(ids) || !options ||
      typeof options !== 'object' || Array.isArray(options)) throw TypeError('Invalid input')
  if (Object.prototype.hasOwnProperty.call(options, 'requireShoes') &&
      typeof options.requireShoes !== 'boolean') throw TypeError('Invalid options')
  const catalog = new Map()
  for (const row of inventory) {
    if (!row || !valid(row.id) || catalog.has(row.id) || !roles.has(row.role) ||
        typeof row.available !== 'boolean') throw TypeError('Invalid inventory')
    catalog.set(row.id, row)
  }
  const errors = new Set(), used = new Set(), count = new Map()
  for (const id of ids) {
    if (!valid(id)) throw TypeError('Invalid item ID')
    if (used.has(id)) { errors.add('DUPLICATE'); continue }
    used.add(id)
    const row = catalog.get(id)
    if (!row?.available) { errors.add('UNAVAILABLE'); continue }
    count.set(row.role, (count.get(row.role) || 0) + 1)
  }
  const n = role => count.get(role) || 0
  const single = n('one') === 1 && !n('top') && !n('bottom')
  const separates = !n('one') && n('top') === 1 && n('bottom') === 1
  if (!single && !separates) errors.add('BASE')
  if (n('shoe') > 1 || (options.requireShoes !== false && !n('shoe'))) errors.add('SHOES')
  return {ok: errors.size === 0, errors: [...errors].sort()}
}
module.exports = {checkLook}

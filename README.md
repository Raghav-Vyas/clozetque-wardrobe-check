# ClozetQue Wardrobe Check

A small JavaScript library for checking whether an outfit still works after a wardrobe item is removed, becomes unavailable or loses sharing permission. It runs locally with no dependencies, network requests or account configuration.

## Quick start

With Node.js 20 or newer, run `npm test`. Try this example in a file beside index.js.

```js
const {checkLook} = require('./index')
const inventory = [
  {id:'kurta', role:'top', available:true},
  {id:'pants', role:'bottom', available:true},
  {id:'flats', role:'shoe', available:true}
]
console.log(checkLook(inventory, ['kurta','pants','flats']))
// {ok: true, errors: []}
inventory[2].available = false
console.log(checkLook(inventory, ['kurta','pants','flats']))
// {ok: false, errors: ['SHOES','UNAVAILABLE']}
```

## Contract

Pass a fresh, authorised inventory for the viewer. The caller must handle authentication, access checks and revocation. This library cannot enforce server permissions.

Each item has a unique nonempty string ID with no surrounding whitespace, a role and a boolean available field. Use one item with role one for a complete base set or combine a top and bottom. Layer and accessory items are optional. A shoe item represents a pair. Pass {requireShoes:false} as the third argument to allow zero pairs. These are configurable product conventions in a limited example, not universal dress rules.

| Code | Meaning |
|---|---|
| BASE | Missing or conflicting base garments |
| SHOES | Missing required footwear or multiple pairs |
| DUPLICATE | Repeated selection ID |
| UNAVAILABLE | Unknown or unavailable item |

Errors are sorted and contain no item IDs. Unavailable items contribute no roles. Malformed inventory and invalid IDs throw TypeError. The function performs no styling or cultural inference.

## Project status

Initial developer preview. Feedback on layered outfits, alternate garment systems and accessible error messages is welcome. See CONTRIBUTING.md.

## API

### `checkLook(inventory, ids, options?)`

Returns `{ok: boolean, errors: string[]}`. It throws `TypeError` for malformed inventory, selection IDs or options.

- `inventory`: array of authorised inventory snapshots.
- `ids`: array of selected item IDs.
- `options.requireShoes`: boolean; defaults to `true`. Set to `false` to allow a valid outfit without footwear.

The result contains only stable error codes. It does not include item IDs or other inventory details.

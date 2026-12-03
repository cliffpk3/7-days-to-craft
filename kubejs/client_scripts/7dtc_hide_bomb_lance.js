// 7DTC 27/11/2026: retired from the pack catalogue.
// 02/12/2026: array form so tools/7dtc_loot_blocked_tag.py keeps it in loot_blocked.
const BOMB_LANCE_HIDDEN = ['scguns:bomb_lance']
JEIEvents.hideItems(event => BOMB_LANCE_HIDDEN.forEach(id => event.hide(id)))

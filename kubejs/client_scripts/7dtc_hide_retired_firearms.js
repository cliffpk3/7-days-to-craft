// 02/12/2026 (user): firearms removed from the game.
const RETIRED_FIREARMS_HIDDEN = [
  'scguns:winnie_millend'
]
JEIEvents.hideItems(event => RETIRED_FIREARMS_HIDDEN.forEach(id => event.hide(id)))

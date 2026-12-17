// 7DTC 04/12/2026 (user): money and cardboard had no role in the game; hidden and kept out of loot (7dtc:loot_blocked).
const SEVEN_DTC_MONEY_CARDBOARD_HIDDEN = [
  'sa_core:money',
  'sa_core:money_bundle',
  'sa_core:cardboard'
]
JEIEvents.hideItems(event => {
  SEVEN_DTC_MONEY_CARDBOARD_HIDDEN.forEach(id => event.hide(id))
})

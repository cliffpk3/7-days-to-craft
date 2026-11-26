// 7DTC (24/11/2026, approved by the user): saturation review of the canned/fast food from other mods, so a single can
// does not out-feed a cooked meal. [hunger or null to keep, saturation modifier]. Values and reasons in
// docs/7DTC-ITENS-COMIDA.md. Startup script: needs a game restart. Check with /kubejs custom_command 7dtc_food_dump.
// Rhino: plain var and for loops only.
var SEVEN_DTC_FOOD = {
  'sa_combat:big_burger': [8, 0.8],
  'survival_instinct:meat_can': [null, 0.85],
  'survival_instinct:bean_can': [null, 0.8],
  'survival_instinct:tuna_can': [null, 0.75],
  'survival_instinct:sardine_can': [null, 0.75],
  'survival_instinct:cod_can': [null, 0.75],
  'survival_instinct:military_can': [null, 0.75],
  'survival_instinct:fruit_can': [null, 0.7],
  'zombie_extreme:canned_stew': [null, 0.75],
  'zombie_extreme:canned_food': [null, 0.85],
  'zombie_extreme:canned_beans': [null, 0.6],
  'zombie_extreme:canned_fruit': [null, 0.6],
  'zombie_extreme:canned_soup': [null, 0.6],
  'zombie_extreme:cat_food': [null, 0.4],
  'zombie_extreme:dog_food': [null, 0.4],
  'zombie_extreme:soda': [null, 0.25]
}
// One closure per item (a var inside the loop would leave every item with the last values).
function sevenDtcFoodPatch(values) {
  return function (item) {
    item.foodProperties = function (food) {
      if (values[0] != null) food.hunger(values[0])
      food.saturation(values[1])
    }
  }
}
ItemEvents.modification(function (event) {
  var ids = Object.keys(SEVEN_DTC_FOOD)
  for (var i = 0; i < ids.length; i++) {
    event.modify(ids[i], sevenDtcFoodPatch(SEVEN_DTC_FOOD[ids[i]]))
  }
})

const SEVEN_DTC_LOTE2_HIDDEN = [
  "sa_combat:beer",
  "sa_combat:candy_package",
  "sa_combat:coffee",
  "sa_combat:duff_beer",
  "sa_combat:energy_drink",
  "sa_combat:monster",
  "sa_combat:whiskey",
  "sa_combat:wine",
  "sa_core:glue",
  "sa_core:plastic_plate",
  "sa_core:small_metal_sheet",
  "scguns:gun_parts",
  "survival_instinct:beer",
  "zombie_extreme:vodka"
]
JEIEvents.hideItems(event => { SEVEN_DTC_LOTE2_HIDDEN.forEach(id => event.hide(id)) })

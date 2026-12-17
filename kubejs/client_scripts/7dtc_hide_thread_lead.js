// 7DTC: retired generation-only items; existing recovery inventories are preserved.
const SEVEN_DTC_RETIRED_HIDDEN = ["survival_instinct:thread", "zombie_extreme:ignotlead"]
JEIEvents.hideItems(event => SEVEN_DTC_RETIRED_HIDDEN.forEach(id => event.hide(id)))

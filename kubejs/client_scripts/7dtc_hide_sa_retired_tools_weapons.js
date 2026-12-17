// 7DTC 02/12/2026: retired sources; existing player items remain registered.
const SEVEN_DTC_SA_RETIRED_HIDDEN = [
  'sa_core:pliers',
  'sa_core:screwdrive',
  'sa_core:crowbar',
  'sa_core:claw_hammer',
  'sa_core:bolt_cutter',
  'sa_core:wrench',
  'sa_core:metal_saw',
  'sa_core:scissor',
  'sa_core:saw',
  'sa_core:mortar_and_pestle',
  'survival_instinct:american_fist',
  'survival_instinct:screwdriver_rapier',
  'survival_instinct:kitchen_knife',
  'survival_instinct:baseball_bat_sword',
  'survival_instinct:b_aseball_bat_with_nails_sword',
  'survival_instinct:machete',
  'survival_instinct:sickle',
  'survival_instinct:police_baton_mace',
  'survival_instinct:pipe_wrench_mace',
  'survival_instinct:wrench_mace',
  'survival_instinct:hunt_knife',
  'survival_instinct:tactical_knife',
  'survival_instinct:hand_axe',
  'survival_instinct:fire_axe',
  'survival_instinct:swat_shield',
  'survival_instinct:greataxe_stop_sign'
]
JEIEvents.hideItems(event => {
  SEVEN_DTC_SA_RETIRED_HIDDEN.forEach(id => event.hide(id))
})

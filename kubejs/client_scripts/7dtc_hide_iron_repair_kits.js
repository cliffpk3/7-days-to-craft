// 7DTC (24/11/2026, sa_combat slice 4): the iron_repair_kits kits are retired; Survivor's Arsenal Repair Kits I-III replace them
// (old kits turn into the new ones in the inventory, BottleUnify).
JEIEvents.hideItems(event => ['copper_repair_kit', 'iron_repair_kit', 'golden_repair_kit'].forEach(id => event.hide('iron_repair_kits:' + id)))

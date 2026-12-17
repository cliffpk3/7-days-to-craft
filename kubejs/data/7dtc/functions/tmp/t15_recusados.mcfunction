# 08/12/2026 tmp T15: retired items stay out (SA crates, farmer and butcher trades); Wolf Scent Pills survive a reopened world chest. Remove after T15 passes.
setblock ~3 ~ ~-2 sa_decor:oak_big_wooden_crate{sa_decor_loot_seed:{config_id:"7dtc_police",locked:0b}} replace
setblock ~3 ~ ~0 sa_decor:big_military_crate{sa_decor_loot_seed:{config_id:"big_military_crate",locked:0b}} replace
# 10/12/2026 (T15: they only shook their heads): near spawn 7dtc_trades shows levels 1-2 only, so level 5 offers were all hidden
summon minecraft:villager ~-3 ~ ~-2 {VillagerData:{profession:"minecraft:farmer",level:1,type:"minecraft:plains"},NoAI:1b,PersistenceRequired:1b}
summon minecraft:villager ~-3 ~ ~-1 {VillagerData:{profession:"minecraft:farmer",level:2,type:"minecraft:plains"},NoAI:1b,PersistenceRequired:1b}
summon minecraft:villager ~-3 ~ ~1 {VillagerData:{profession:"minecraft:butcher",level:1,type:"minecraft:plains"},NoAI:1b,PersistenceRequired:1b}
summon minecraft:villager ~-3 ~ ~2 {VillagerData:{profession:"minecraft:butcher",level:2,type:"minecraft:plains"},NoAI:1b,PersistenceRequired:1b}
execute if block ~ ~ ~3 minecraft:air run setblock ~ ~ ~3 minecraft:chest{ForgeData:{7dtc_world_container:1b},Items:[{Slot:0b,id:"sa_combat:stamina_boost_pills",Count:2b}]} keep
tellraw @s {"text":"T15: crates 3 blocks east (search a few times: no Zombie Extreme weapons); farmers and butchers (levels 1 and 2) 3 blocks west (open their trades: no cans); chest 3 blocks south with Wolf Scent Pills: take them, put them back, close and reopen: they stay.","color":"yellow"}

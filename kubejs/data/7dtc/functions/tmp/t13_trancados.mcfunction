# 08/12/2026 tmp T13: locked chests level 2 (acacia) and 3 (prismarine) with ordinary loot, plus their keys. Remove after T13 passes.
setblock ~3 ~ ~-1 quark:acacia_chest{LootTable:"minecraft:chests/simple_dungeon",CustomName:'{"text":"Level 2 chest"}',ForgeData:{"7dtc_test_label":"T13 Baú nível 2"}} replace
setblock ~3 ~ ~1 quark:prismarine_chest{LootTable:"minecraft:chests/simple_dungeon",CustomName:'{"text":"Level 3 chest"}',ForgeData:{"7dtc_test_label":"T13 Baú nível 3"}} replace
give @s wrd:keystrongholdchest_gold 1
give @s wrd:keystrongholdchest_diamond 1
tellraw @s {"text":"T13: level 2 chest (north) and level 3 chest (south), 3 blocks east. Test in Survival: open each with its key (gold = level 2, diamond = level 3). Expect new materials and a weapon part on top of the ordinary loot.","color":"yellow"}

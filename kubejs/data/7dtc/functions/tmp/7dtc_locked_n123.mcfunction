# 12/12/2026 tmp (P.03.10): locked chests level 1 (ancient), 2 (acacia) and 3 (prismarine) with ordinary loot, plus their keys. Remove after the test passes.
setblock ~3 ~ ~-2 quark:ancient_chest{LootTable:"minecraft:chests/simple_dungeon",CustomName:'{"text":"Level 1 chest"}'} replace
setblock ~3 ~ ~ quark:acacia_chest{LootTable:"minecraft:chests/simple_dungeon",CustomName:'{"text":"Level 2 chest"}'} replace
setblock ~3 ~ ~2 quark:prismarine_chest{LootTable:"minecraft:chests/simple_dungeon",CustomName:'{"text":"Level 3 chest"}'} replace
give @s wrd:keystrongholdchest_iron 1
give @s wrd:keystrongholdchest_gold 1
give @s wrd:keystrongholdchest_diamond 1
tellraw @s {"text":"Locked chests, 3 blocks east: level 1 (north), level 2 (middle), level 3 (south). In Survival, open each with its key: iron = 1, gold = 2, diamond = 3.","color":"yellow"}

# Temporary acceptance kit. Remove after validation. Does not touch existing blocks.
give @s sa_combat:bandage 1
give @s minecraft:dirt 1
tellraw @s {"text":"7DTC: bandage via /give must stay in inventory, backpack, Ender Chest and player chest. Next table gives dirt only.","color":"yellow"}
loot give @s loot 7dtc:tmp/7dtc_blocked_filter
execute if block ~ ~ ~2 minecraft:air run setblock ~ ~ ~2 minecraft:chest{ForgeData:{7dtc_world_container:1b},Items:[{Slot:0b,id:"sa_combat:bandage",Count:1b},{Slot:1b,id:"minecraft:dirt",Count:1b}]} keep
tellraw @s {"text":"7DTC: if the space two blocks south was empty, a world chest was prepared there. First opening removes bandage only. Deposit your bandage, reopen: it must stay.","color":"yellow"}

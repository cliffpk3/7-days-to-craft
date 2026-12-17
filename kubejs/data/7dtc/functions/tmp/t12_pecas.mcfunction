# 08/12/2026 tmp T12: SA crates with the hardware, garage (workshop), police and military profiles, 3 blocks east. Remove after T12 passes.
setblock ~3 ~ ~-3 sa_decor:oak_big_wooden_crate{sa_decor_loot_seed:{config_id:"7dtc_hardware_zone_box",locked:0b},ForgeData:{"7dtc_test_label":"T12 Ferragem"}} replace
setblock ~3 ~ ~-1 sa_decor:oak_big_wooden_crate{sa_decor_loot_seed:{config_id:"7dtc_garage",locked:0b},ForgeData:{"7dtc_test_label":"T12 Oficina"}} replace
setblock ~3 ~ ~1 sa_decor:oak_big_wooden_crate{sa_decor_loot_seed:{config_id:"7dtc_police",locked:0b},ForgeData:{"7dtc_test_label":"T12 Delegacia"}} replace
setblock ~3 ~ ~3 sa_decor:big_military_crate{sa_decor_loot_seed:{config_id:"big_military_crate",locked:0b},ForgeData:{"7dtc_test_label":"T12 Militar"}} replace
tellraw @s {"text":"T12: 4 crates 3 blocks east (north to south: hardware, workshop, police, military). Opening one names it in chat ([Teste] ...). Search each one several times (run /function 7dtc:tmp/t12_pecas again for fresh crates). Expect Mechanical Component, Chemical and Energy Can; never Gun Parts, Glue or Energy Drink.","color":"yellow"}

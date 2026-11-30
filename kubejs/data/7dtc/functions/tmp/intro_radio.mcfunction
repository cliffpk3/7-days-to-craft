# Temporary kit (29/11/2026): Central -> Salvage -> Field Radio tutorial. Remove after validation.
# Resets the Central Workshop, Salvage and Field Radio steps and frees the one-per-world radio again.
advancement revoke @s only seven_days_radio:field_radio
ftbquests change_progress @s reset 7D7C110000000003
ftbquests change_progress @s reset 7D7C110000000031
ftbquests change_progress @s reset 7D7C900000000001
7dtcuniquereset
tellraw @s {"text":"7DTC: open your Central Workshop (step completes again) and claim the reward: 2 Camera, 2 Cellphone, 3 Copper Ingots. Keep no Electronic Scrap/Screws in the inventory for the salvage path.","color":"yellow"}
tellraw @s {"text":"7DTC: follow the green outline: Processing > Salvage > Shift-click the camera/phone > Salvage all > Utility > Utility sub-tab > Field Radio > Craft. A second radio must be refused (Unique).","color":"yellow"}

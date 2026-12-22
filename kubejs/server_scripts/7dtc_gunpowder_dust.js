// 22/12/2026: 1 Gunpowder made 6 Gunpowder Dust and each Dust salvages into 1 Gunpowder: endless gunpowder. Dust is only found now.
ServerEvents.recipes(event => {
  ;['scguns:gunpowder_dust_from_gunpowder', 'scguns:create/gunpowder_dust_from_gunpowder_milling'].forEach(id => event.remove({ id: id }))
})

// 26/11/2026: only Central Forge is built; old station blocks keep their registrations.
ServerEvents.recipes(event => {
  ['weapons', 'armor', 'ordnance', 'utility_potion'].forEach(kind =>
    event.remove({ output: 'seven_days_workbenches:' + kind + '_workbench' }))
})

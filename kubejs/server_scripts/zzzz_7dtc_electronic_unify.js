// 7DTC 24/11/2026: one electronic primary; registered old item stays readable in saves.
ServerEvents.recipes(event => {
  event.replaceInput({}, 'sa_core:electric_scrap', 'survival_instinct:electronic_scrap')
  event.replaceOutput({}, 'sa_core:electric_scrap', 'survival_instinct:electronic_scrap')
})

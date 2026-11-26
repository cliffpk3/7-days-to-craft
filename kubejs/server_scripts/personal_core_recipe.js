// 22/11/2026: the Field Radio (seven_days_radio) replaced the TaCZ statue as the personal Core.
// The statue has no recipe any more.
ServerEvents.recipes(event => {
  event.remove({ id: 'tacz:statue' })
})

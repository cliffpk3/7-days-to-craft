// 7DTC 04/12/2026 (user): money and cardboard removed; their recipes and the boxes packed with cardboard go too.
ServerEvents.recipes(event => {
  ['sa_core:money', 'sa_core:money_bundle', 'sa_core:cardboard'].forEach(id => {
    event.remove({ output: id })
    event.remove({ input: id })
  })
  ;['sa_core:box_of_nails', 'sa_core:box_of_screws', 'sa_core:box_of_paperclips', 'sa_core:materials/lunch_bag',
    'sa_core:currency/bundle', 'sa_core:currency/money_from_bundle', 'sa_core:materials/cardboard'
  ].forEach(id => event.remove({ id: id }))
})

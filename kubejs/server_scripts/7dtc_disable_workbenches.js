// 02/12/2026 (user): external workbenches disabled (CGM/TaCZ recipes were already removed elsewhere).
ServerEvents.recipes(event => {
  event.remove({ output: 'cgm:workbench' })
  event.remove({ output: 'refurbished_furniture:workbench' })
  event.remove({ output: 'sa_decor:decor_workbench' })
  event.remove({ output: 'tacz:workbench_a' })
  event.remove({ output: 'tacz:workbench_b' })
  event.remove({ output: 'tacz:workbench_c' })
})

// 7DTC 02/12/2026: remove retired crafting tools from active costs.
// Pliers, Can Opener and reusable materials retain their existing routes.
ServerEvents.recipes(event => {
  const retired = [
    'sa_core:screwdrive',
    'sa_core:crowbar',
    'sa_core:claw_hammer',
    'sa_core:bolt_cutter',
    'sa_core:wrench',
    'sa_core:metal_saw',
    'sa_core:scissor',
    'sa_core:saw',
    'sa_core:mortar_and_pestle'
  ]

  retired.forEach(id => event.remove({ output: id }))
  // 04/12/2026 (user): Pliers retired; recipes that needed it (screws, SA Decor key/lock/lockpick) go too.
  event.remove({ output: 'sa_core:pliers' })
  event.remove({ input: 'sa_core:pliers' })

  const replacements = []

  event.forEachRecipe({ mod: 'sa_core' }, recipe => {
    const oldId = String(recipe.getId())
    if (!oldId.startsWith('sa_core:saw_cutting/')) return
    const json = JSON.parse(recipe.json.toString())
    json.ingredients = json.ingredients.filter(
      ingredient => ingredient.item !== 'sa_core:saw'
    )
    replacements.push({
      oldId: oldId,
      newId: '7dtc:sa_core_without_tools/' + oldId.substring('sa_core:'.length),
      json: json
    })
  })

  replacements.forEach(row => {
    event.remove({ id: row.oldId })
    event.custom(row.json).id(row.newId)
  })

  const adapted = [
    {
      oldId: 'sa_core:metal_sheet',
      json: {
        type: 'minecraft:crafting_shapeless',
        ingredients: [{ item: 'minecraft:iron_ingot' }],
        result: { item: 'sa_core:metal_sheet', count: 1 }
      }
    },
    {
      oldId: 'sa_core:materials/fermented_mash',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: [' A ', 'BCD'],
        key: {
          A: { item: 'minecraft:sugar' },
          B: { item: 'minecraft:wheat' },
          C: { item: 'sa_core:water_bottle' },
          D: { item: 'minecraft:wheat' }
        },
        result: { item: 'sa_core:fermented_mash', count: 3 }
      }
    },
    {
      oldId: 'sa_core:tools/jerry_can',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: [' BC', 'D E', 'FGH'],
        key: {
          B: { item: 'sa_core:metal_pipe' },
          C: { item: 'sa_core:metal_sheet' },
          D: { item: 'sa_core:metal_sheet' },
          E: { item: 'sa_core:metal_sheet' },
          F: { item: 'sa_core:metal_sheet' },
          G: { item: 'sa_core:metal_sheet' },
          H: { item: 'sa_core:metal_sheet' }
        },
        result: { item: 'sa_core:jerry_can', count: 1 }
      }
    },
    {
      oldId: 'sa_core:fabric_patch',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['AB', 'C '],
        key: {
          A: { item: 'sa_core:thread' },
          B: { item: 'sa_core:rags' },
          C: { item: 'sa_core:rags' }
        },
        result: { item: 'sa_core:fabric_patch', count: 1 }
      }
    },
    {
      oldId: 'sa_core:leather_strip',
      json: {
        type: 'minecraft:crafting_shapeless',
        ingredients: [{ item: 'minecraft:leather' }],
        result: { item: 'sa_core:leather_strip', count: 4 }
      }
    },
    {
      oldId: 'sa_decor:linking_tool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['PEP', 'RIR'],
        key: {
          P: { item: 'fracturepoint:polymer_compound' },
          E: { item: 'sa_core:electric_scrap' },
          R: { item: 'minecraft:redstone' },
          I: { item: 'sa_core:insulated_copper_wire' }
        },
        result: { item: 'sa_decor:linking_tool', count: 1 }
      }
    }
  ]

  adapted.forEach(row => {
    event.remove({ id: row.oldId })
    event.custom(row.json).id(
      '7dtc:sa_core_without_tools/' + row.oldId.replace(':', '/')
    )
  })
})

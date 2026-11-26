// 7DTC tool (24/11/2026): writes the real food values of the pack's food mods to kubejs/exported/7dtc_foods.json
// with /kubejs custom_command 7dtc_food_dump. Source of docs/7DTC-ITENS-COMIDA.md (tools/7dtc_food_catalog.py).
// Rhino: plain var and for loops only (const inside callbacks failed as "redeclaration").
function sevenDtcFoodDump() {
  var wanted = ['sa_combat', 'survival_instinct', 'zombie_extreme', 'minecraft', 'refurbished_furniture', 'doomsday_decoration']
  var out = {}
  var count = 0
  var firstError = null
  var ids = Ingredient.all.itemIds.toArray()
  for (var i = 0; i < ids.length; i++) {
    var id = String(ids[i])
    if (wanted.indexOf(id.split(':')[0]) < 0) continue
    try {
      var itemStack = Item.of(id)
      var theItem = itemStack.item
      if (!theItem.isEdible()) continue
      var food = theItem.getFoodProperties(itemStack, null)
      if (!food) continue
      var fx = []
      var effects = food.getEffects()
      for (var j = 0; j < effects.size(); j++) {
        var pair = effects.get(j)
        var inst = pair.getFirst()
        fx.push([String(inst.getEffect().getDescriptionId()), inst.getDuration(), inst.getAmplifier(), pair.getSecond()])
      }
      out[id] = { n: food.getNutrition(), s: food.getSaturationModifier(), meat: food.isMeat(), fast: food.isFastFood(), always: food.canAlwaysEat(), fx: fx }
      count++
    } catch (e) { if (!firstError) firstError = id + ': ' + e }
  }
  JsonIO.write('kubejs/exported/7dtc_foods.json', out)
  console.info('[7DTC] food dump: ' + count + ' foods' + (firstError ? '; first error ' + firstError : ''))
}
ServerEvents.customCommand('7dtc_food_dump', function (event) { sevenDtcFoodDump() })

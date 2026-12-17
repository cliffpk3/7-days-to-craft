// 7DTC: inspect active recipes; never resurrect disabled gun-bench/Create recipes.
ServerEvents.recipes(event => {
  const map = JsonIO.read('config/7dtc_item_unify.json')
  const retired = Object.keys(map)
  const adapted = []
  function hasRetired(v) {
    if (typeof v === 'string') return retired.indexOf(v) >= 0
    if (!v || typeof v !== 'object') return false
    return Object.keys(v).some(k => hasRetired(v[k]))
  }
  function rewrite(v) {
    if (typeof v === 'string') return map[v] || v
    if (!v || typeof v !== 'object') return v
    Object.keys(v).forEach(k => { v[k] = rewrite(v[k]) })
    return v
  }
  // Keep the original output removals, including custom serializers.
  retired.forEach(id => event.remove({ output: id }))
  event.remove({ id: 'scguns:needle_from_flechette' })
  event.forEachRecipe({}, recipe => {
    const data = JSON.parse(recipe.json.toString())
    if (!hasRetired(data)) return
    const id = String(recipe.getId())
    // Packages are not unit ingredients. Also catch serializers with unusual output filters.
    if (hasRetired(data.result) || hasRetired(data.results) || hasRetired(data.output) ||
        JSON.stringify(data).indexOf('sa_combat:candy_package') >= 0) {
      event.remove({ id: id })
      return
    }
    adapted.push({ id: id, data: rewrite(data) })
    event.remove({ id: id })
  })
  adapted.forEach(row => event.custom(row.data).id(row.id))
})

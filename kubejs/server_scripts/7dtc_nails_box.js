// 22/11/2026 (user): the Nails Box (survival_instinct:nails_box) gives Nails when opened (right-click).
// 12 Nails per box (the Ordnance bench makes 6 Nails from 3 iron nuggets): editable here, no build needed.
const NAILS_PER_BOX = 12

ItemEvents.rightClicked('survival_instinct:nails_box', event => {
  const player = event.player
  player.give(Item.of('sa_core:nails', NAILS_PER_BOX))
  if (!player.creativeMode) event.item.shrink(1)
  player.level.playSound(null, player.x, player.y, player.z, 'minecraft:block.chain.break', 'players', 0.6, 1.4)
  event.cancel()
})

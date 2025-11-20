player.onItemInteracted(TRIDENT, function () {
    blocks.fill(
    GLASS,
    pos(0, 0, 0),
    pos(0, 0, 0),
    FillOperation.Replace
    )
    blocks.fill(
    WATER,
    pos(6, 1, -9),
    pos(11, 6, 9),
    FillOperation.Replace
    )
    mobs.spawn(DOLPHIN, randpos(
    pos(6, 1, 9),
    pos(11, 6, 9)
    ))
    mobs.spawn(PUFFERFISH, randpos(
    pos(6, 1, 9),
    pos(11, 6, 9)
    ))
    blocks.place(BUBBLE_CORAL_FAN, randpos(
    pos(6, 1, -9),
    pos(11, 0, 9)
    ))
    blocks.place(SEAGRASS, randpos(
    pos(6, 1, 9),
    pos(11, 0, 9)
    ))
    for (let index = 0; index < 4; index++) {
    	
    }
})

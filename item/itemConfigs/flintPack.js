/*##############################################################################
# Flint item set
##############################################################################*/
ITEMS.Config.flintPack = function(){
    let config = [];
    
    ITEMS.Names.Flint = "Flint";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.Flint,
            description: "An upgrade from bone and wood",
            sprite: SPRITES.static.items.Flint,
            stackSize: 8
    });

    ITEMS.Names.FlintKnife = "FlintKnife";
    config.push({
            type: ITEMS.Types.Gear,
            name: ITEMS.Names.FlintKnife,
            description: "Good for cutting cordage.",
            sprite: SPRITES.static.items.FlintKnife,
            stackSize: 1,
            effects: [],
            slots: [
                GEAR.slots.hand,
                GEAR.slots.offHand
            ],
            attacks: [
                STATS.AttackFactory.Knife()
            ],
            gearType: ITEMS.Gear.Types.Weapon,
            tags: ["sharp"]

    });

    ITEMS.Names.FlintAxe = "FlintAxe";
    config.push({
            type: ITEMS.Types.Gear,
            name: ITEMS.Names.FlintAxe,
            description: "Good for felling trees.",
            sprite: SPRITES.static.items.FlintAxe,
            stackSize: 1,
            effects: [],
            slots: [
                GEAR.slots.hand,
                GEAR.slots.offHand
            ],
            attacks: [
                STATS.AttackFactory.Axe()
            ],
            gearType: ITEMS.Gear.Types.Weapon,
            tags: ["sharp"]
    });

    ITEMS.Names.FlintAxe = "FlintAxe";
    config.push({
            type: ITEMS.Types.Gear,
            name: ITEMS.Names.FlintAxe,
            description: "Good for felling trees.",
            sprite: SPRITES.static.items.FlintAxe,
            stackSize: 1,
            effects: [],
            slots: [
                GEAR.slots.hand,
                GEAR.slots.offHand
            ],
            attacks: [
                STATS.AttackFactory.Axe()
            ],
            gearType: ITEMS.Gear.Types.Weapon,
            tags: ["sharp"]
    });

    ITEMS.Names.StonePickaxe = "StonePickaxe";
    config.push({
            type: ITEMS.Types.Gear,
            name: ITEMS.Names.StonePickaxe,
            description: "Fight rock with rock",
            sprite: SPRITES.static.items.StonePickaxe,
            stackSize: 1,
            effects: [],
            slots: [
                GEAR.slots.hand,
                GEAR.slots.offHand
            ],
            attacks: [
                STATS.AttackFactory.Pickaxe()
            ],
            gearType: ITEMS.Gear.Types.Weapon,
            tags: []
    });

    ITEMS.Names.FlintSword = "FlintSword";
    config.push({
            type: ITEMS.Types.Gear,
            name: ITEMS.Names.FlintSword,
            description: "A tool of war",
            sprite: SPRITES.static.items.FlintSword,
            stackSize: 1,
            effects: [],
            slots: [
                GEAR.slots.hand,
                GEAR.slots.offHand
            ],
            attacks: [
                STATS.AttackFactory.Sword()
            ],
            gearType: ITEMS.Gear.Types.Weapon,
            tags: ["sharp"]
    });

    return config;
};
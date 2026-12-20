/*##############################################################################
# Misc items go here until they're given a better home
##############################################################################*/
ITEMS.Config.starterPack = function(){
    let config = [];

    ITEMS.Names.MixedSeeds = "MixedSeeds";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.MixedSeeds,
            description: "Plant them to see what they grow.",
            sprite: SPRITES.static.items.Seeds,
            stackSize: 64,
            getCrop: () => { return ENTITYFACTORY.OatCrop(); }
    });

    ITEMS.Names.Talon = "Talon";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.Talon,
            description: "Seems sharp",
            sprite: SPRITES.static.items.Talon,
            stackSize: 8
    });

    ITEMS.Names.Stick = "Stick";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.Stick,
            description: "Was once part of a tree",
            sprite: SPRITES.static.items.Stick,
            stackSize: 8
    });

    ITEMS.Names.Rope = "Rope";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.Rope,
            description: "Seems sturdy",
            sprite: SPRITES.static.items.Rope,
            stackSize: 8
    });

    ITEMS.Names.Rock = "Rock";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.Rock,
            description: "Has some heft to it",
            sprite: SPRITES.static.items.Rock,
            stackSize: 8
    });

    ITEMS.Names.Resin = "Resin";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.Resin,
            description: "Sticky and flammable",
            sprite: SPRITES.static.items.Resin,
            stackSize: 8,
    });

    ITEMS.Names.Fiber = "Fiber";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.Fiber,
            description: "Twist together to make cordage",
            sprite: SPRITES.static.items.Fiber,
            stackSize: 64,
    });

    ITEMS.Names.Wood = "Wood";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.Wood,
            description: "A fine material.",
            sprite: SPRITES.static.items.Wood,
            stackSize: 8,
    });
    ITEMS.Names.Torch = "Torch";
    config.push({
            type: ITEMS.Types.Gear,
            name: ITEMS.Names.Torch,
            description: "One a day keeps the doctor away",
            sprite: SPRITES.static.items.Torch,
            stackSize: 8,
            effects: [
                STATS.Effect.Torch(50, null, ITEMS.Types.Gear + "" + ITEMS.Names.Torch)
            ],
            slots: [
                GEAR.slots.hand,
                GEAR.slots.offHand
            ]
    });
    ITEMS.Names.Cultivator = "Cultivator";
    config.push({
            type: ITEMS.Types.Gear,
            name: ITEMS.Names.Cultivator,
            description: "Tills the earth.",
            sprite: SPRITES.static.items.Cultivator,
            stackSize: 1,
            effects: [],
            slots: [
                GEAR.slots.hand,
                GEAR.slots.offHand
            ],
            primaryUse: ITEMS.Uses.Cultivate,
            energyCost: 1
    });

    ITEMS.Names.Oats = "Oats";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.Oats,
            description: "Good for pottage",
            sprite: SPRITES.static.items.Oats,
            stackSize: 64,
            getCrop: () => { return ENTITYFACTORY.OatCrop(); }
    });

    ITEMS.Names.GrassBed = "GrassBed";
    config.push({
            type: ITEMS.Types.Base,
            name: ITEMS.Names.GrassBed,
            description: "A warm and soft place to lay",
            sprite: SPRITES.static.items.GrassBed,
            stackSize: 1,
            use: ITEMS.Uses.placeGrassBed
    });

    ITEMS.Names.Hammer = "Hammer";
    config.push({
            type: ITEMS.Types.Gear,
            name: ITEMS.Names.Hammer,
            description: "If you build it, they will come.",
            sprite: SPRITES.static.items.Hammer,
            stackSize: 1,
            effects: [],
            slots: [ GEAR.slots.hand ],
            primaryUse: ITEMS.Uses.startBuild,
            secondaryUse: ITEMS.Uses.openBuildMenu,
            needsUpdate: true,
            update: ITEMS.Updates.ShowBuildPlacement
    });

    return config;
};
BUILDING.Config.starterPack = function(){
    let ret = [];

    BUILDING.BlueprintNames.Hovel = "Hovel";
    ret.push(BUILDING.Blueprint.new(
        BUILDING.BlueprintNames.Hovel,
        [
            CRAFTING.Ingredient.new(ITEMS.Names.Rock, 1),
            CRAFTING.Ingredient.new(ITEMS.Names.Fiber, 1)
        ],
        ENTITYFACTORY.Hovel
    ));

    return ret;
};
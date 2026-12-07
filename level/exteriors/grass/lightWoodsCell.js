/*##############################################################################
# Cell with a moderate amount of trees
##############################################################################*/
LEVEL.Generate.Cell.LightWoods = function(){
    let data = LEVEL.Generate.GrassyLevel();
    let cg = LEVEL.Generate.Cell.new(data, data.levelRect);
    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Grass,
        UTILITY.randRange(100, 150)
    );

    cg.placeEntitiesRandomly(
        ENTITYFACTORY.BerryBush,
        UTILITY.randRange(5, 10)
    );
    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Bush,
        UTILITY.randRange(5, 10)
    );

    cg.placeEntitiesRandomly(
        ENTITYFACTORY.BirchTree,
        UTILITY.randRange(100, 150)
    );

    cg.placeItemsRandomly(
        ITEMS.Names.Stick,
        UTILITY.randRange(25, 30)
    );
    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Deer,
        UTILITY.randRange(1, 3)
    );
    return data;
};
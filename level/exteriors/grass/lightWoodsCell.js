/*##############################################################################
# Cell with a moderate amount of trees
##############################################################################*/
LEVEL.Generate.Cell.LightWoods = function(data, rect){
    let cg = LEVEL.Generate.Cell.new(data, rect);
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

};
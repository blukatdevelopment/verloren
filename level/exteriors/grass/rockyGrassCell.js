/*##############################################################################
# Cell with a bunch of rocks
##############################################################################*/
LEVEL.Generate.Cell.RockyGrass = function(){
    let data = LEVEL.Generate.GrassyLevel();
    let cg = LEVEL.Generate.Cell.new(data, data.levelRect);
    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Boulder,
        UTILITY.randRange(10, 20)
    );

    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Grass,
        UTILITY.randRange(50, 100)
    );

    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Bush,
        UTILITY.randRange(1, 5)
    );

    cg.placeItemsRandomly(
        ITEMS.Names.Rock,
        UTILITY.randRange(50, 100)
    );

    cg.placeItemsRandomly(
        ITEMS.Names.Flint,
        UTILITY.randRange(1, 10)
    );

    if(RANDOM.roll(20) == 1){
        cg.placeEntityRandomly(ENTITYFACTORY.BirchTree());
    }
    return data;
};
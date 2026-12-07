/*##############################################################################
# Cell with tons of bushes
##############################################################################*/
LEVEL.Generate.Cell.Brushy = function(){
    let data = LEVEL.Generate.GrassyLevel();
    let cg = LEVEL.Generate.Cell.new(data, data.levelRect);
    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Grass,
        UTILITY.randRange(100, 150)
    );

    cg.placeEntitiesRandomly(
        ENTITYFACTORY.BerryBush,
        UTILITY.randRange(25, 50)
    );
    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Bush,
        UTILITY.randRange(25, 50)
    );

    if(RANDOM.roll(20) == 1){
        cg.placeEntityRandomly(ENTITYFACTORY.BirchTree());
    }
    return data;
};
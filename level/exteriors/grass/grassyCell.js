/*##############################################################################
# Cell with mostly grass in it
##############################################################################*/
LEVEL.Generate.Cell.Grassy = function(data, rect){
    let cg = LEVEL.Generate.Cell.new(data, rect);
    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Grass,
        UTILITY.randRange(200, 300)
    );

    cg.placeEntitiesRandomly(
        ENTITYFACTORY.BerryBush,
        UTILITY.randRange(1, 5)
    );

    if(RANDOM.roll(20) == 1){
        cg.placeEntityRandomly(ENTITYFACTORY.BirchTree());
    }
};
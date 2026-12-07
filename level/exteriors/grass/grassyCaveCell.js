/*##############################################################################
# Cell with a bunch of rocks
##############################################################################*/
LEVEL.Generate.Cell.GrassyCave = function(){
    let data = LEVEL.Generate.GrassyLevel();
    let cg = LEVEL.Generate.Cell.new(data, data.levelRect);

    cg.placeEntityRandomly(ENTITYFACTORY.CaveEntrance());
    for(let i = 0; i < 5; i++){
        if(RANDOM.roll(6) == 1){
            cg.placeEntityRandomly(ENTITYFACTORY.CaveEntrance());
        }
    }


    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Boulder,
        UTILITY.randRange(3, 5)
    );

    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Grass,
        UTILITY.randRange(10, 50)
    );

    cg.placeEntitiesRandomly(
        ENTITYFACTORY.Bush,
        UTILITY.randRange(1, 5)
    );

    cg.placeItemsRandomly(
        ITEMS.Names.Rock,
        UTILITY.randRange(10, 20)
    );

    cg.placeItemsRandomly(
        ITEMS.Names.Flint,
        UTILITY.randRange(1, 2)
    );

    
    cg.placeEntitiesRandomly(
        ENTITYFACTORY.BirchTree, 
        UTILITY.randRange(1, 5)
    );
    return data;
};
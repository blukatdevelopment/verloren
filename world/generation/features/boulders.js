GENERATE.Boulders = {};
GENERATE.Boulders.single = function(data, rect){
    let ret = GENERATE.batchPlacementSteps(
        data, rect, ENTITYFACTORY.Boulder, 1
    );
    ret.push(...GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.RockStack, 0.05
    ));

    return ret; 
};
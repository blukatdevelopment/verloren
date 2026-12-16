GENERATE.Trees = {};
GENERATE.Trees.block = function(data, rect){
    let ret = GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.BirchTree, 0.05
    );
    ret.push(...GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.StickStack, 0.05
    ));
    return ret;
};

GENERATE.Trees.sparse = function(data, rect){
    let ret = GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.BirchTree, 0.005
    );
    ret.push(...GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.StickStack, 0.005
    ));
    return ret;
};
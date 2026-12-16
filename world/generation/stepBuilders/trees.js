GENERATE.Trees = {};
GENERATE.Trees.block = function(data, rect){
    return GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.BirchTree, 0.5
    );
};

GENERATE.Trees.light = function(data, rect){
    return GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.BirchTree, 0.1
    );
};
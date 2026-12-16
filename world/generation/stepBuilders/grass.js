GENERATE.Grass = {};
GENERATE.Grass.patch = function(data, rect){
    return GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.Grass, 0.1
    );
};
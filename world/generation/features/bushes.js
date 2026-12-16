GENERATE.Bushes = {};
GENERATE.Bushes.patch = function(data, rect){
    let ret = GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.BerryBush, 0.05
    );
    ret.push(...GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.Bush, 0.05
    ));
    return ret;
};

GENERATE.Bushes.sparse = function(data, rect){
	let density = UTILITY.randRange(100, 1000);
	density = 1/density;
    let ret = GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.BerryBush, density
    );
    ret.push(...GENERATE.blockPlacementSteps(
        data, rect, ENTITYFACTORY.Bush, density
    ));
    return ret;
};
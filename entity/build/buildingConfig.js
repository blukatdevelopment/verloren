
BUILDING.Config.init = function(){
    BUILDING.Blueprints = BUILDING.Config.getBlueprintsConfig();
};

BUILDING.Config.getBlueprintsConfig = function(){
    let config = [];
    config.push(...BUILDING.Config.starterPack());
    return config;
};

BUILDING.GetByName = function(name){
    for(let blueprint of BUILDING.Blueprints){
        if(name == blueprint.name){
            return blueprint;
        }
    }
    return false;
}
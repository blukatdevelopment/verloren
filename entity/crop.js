/*##############################################################################
# A plant that grows from a plot
##############################################################################*/

ENTITY.Crop = {};
ENTITY.Crop.new = function(){
    let c = ENTITY.baseEntity.new();
    c.birthdate = null;
    c.growthStages = [];
    c.update = function(){
        let stage = c.getActiveCropSprite();
        if(stage && stage.sprite){
            c.renderer.sprite = stage.sprite;
        }
    };

    c.getActiveGrowthStage = function(){
        let daysOld = c.getDaysOld();
        for(let i = c.mileStones.length -1; i > -1; i--){
            let milestone = c.mileStones[i];
            if(c.daysOld >= milestone.age){
                return milestone.sprite
            }
        }
    };
    c.getDaysOld = function(){
        return TIME.now().daysSince(c.birthDate);
    };
    c.collider.rigid = false;
    return c;
};

ENTITY.Crop.GrowthStage = {};
ENTITY.Crop.GrowthStage.new = function(age, sprite, harvestable){
    let stage = {
        age: age,
        sprite: sprite,
        harvestable: harvestable
    };
    return stage;
};
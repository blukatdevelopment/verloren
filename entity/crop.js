/*##############################################################################
# A plant that grows from a plot
##############################################################################*/

ENTITY.Crop = {};
ENTITY.Crop.new = function(){
    let c = ENTITY.baseEntity.new();
    c.plot = null;
    c.birthDate = null;
    c.growthStages = [];
    c.update = function(){
        let stage = c.getActiveGrowthStage();
        if(stage && stage.sprite){
            c.renderer.sprite = stage.sprite;
        }
    };
    c.getActiveGrowthStage = function(){
        let daysOld = c.getDaysOld();
        for(let i = c.growthStages.length-1; i > -1; i--){
            let stage = c.growthStages[i];
            if(daysOld >= stage.age){
                return stage;
            }
        }
    };
    c.getDaysOld = function(){
        let now = TIME.now();
        let age = now.daysSince(c.birthDate);
        //console.log(now.days + ", " + c.birthDate.days + ", " + age);
        return age;
    };
    c.placeOnPlot = function(position){
        // A plot is 16px square, and a crop is 32px
        position.x -= 8;
        position.y -= 16;
        c.position = position;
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
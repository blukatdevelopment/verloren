/*##############################################################################
# A plant that grows from a plot
##############################################################################*/

ENTITY.Crop = {};
ENTITY.Crop.new = function(){
    let c = ENTITY.baseEntity.new();
    c.plot = null;
    c.parent = null;
    c.birthDate = null;
    c.growthStages = [];
    c.lootTable = null;
    c.requiresTool = false;
    c.tool = null;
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
    c.onInteract = function(interaction){
        if(interaction == null || interaction.initiator == null){
            return;
        }
        if(!c.getActiveGrowthStage().harvestable){
            return;
        }
        let actor = interaction.initiator;
        let items = actor.drawnItems();
        items.push(actor.activeItem());

        let cost = c.getHarvestEnergyCost(items);
        if(actor.stats == null || !actor.stats.consumeEnergy(cost)){
            return;
        }
        // Break link so this can be garbage-collected
        c.parent.crop = null;
        c.destroy();
    };
    c.getHarvestEnergyCost = function(items){
        let cost = 1;
        if(c.requiresTool){
            cost = 3;
            for(let item of items){
                if(item && item.tags && item.tags.includes(c.tool)){
                    cost = 1;
                }
            }
        }
        return cost;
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
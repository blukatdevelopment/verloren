/*##############################################################################
# functions to assign to an entity onInteract()
##############################################################################*/
ENTITY.Interactions = {};

ENTITY.Interactions.sleep = function(interaction){
    if(interaction.initiator == null || !interaction.initiator.hasTag("player")){
        // Only players get to accelerate time
        return;
    }
    let actor = interaction.initiator;
    if(actor.stats){
    	let duration = TIME.minute * 5;
    	let amount = 1;
    	actor.stats.addEffect(STATS.Effect.WellRested(amount, duration));
    }
    TIME.advanceToDawn();
    UTILITY.notification("You wake at dawn feeling well-rested.");
};

ENTITY.Interactions.buildSite = function(interaction){
    if(interaction.initiator == null){
        // Only players get to accelerate time
        return;
    }
    let actor = interaction.initiator;

    if(interaction.target == null){
        return;
    }
    let site = interaction.target;
    if(site.blueprint == null || site.inventory == null){
        return;
    }
    let blueprint = site.blueprint;
    let inventory = site.inventory;
    let needed = blueprint.materialsNeeded(inventory);
    for(let materialNeeded of needed){
        let quant = actor.queryItemQuantity(materialNeeded.itemName);
        if(quant > 0){
            actor.removeItemQuantity(materialNeeded.itemName, quant);
            inventory.pickUp(ITEMS.create(materialNeeded.itemName, quant, 0));
        }
    }
    if(blueprint.materialsNeeded(inventory).length > 0){
        return;
    }
    let levelRenderer = SCENE.getLevelRenderer();
    if(levelRenderer == null){
        return;
    }
    console.log("Construction complete");
    let building = blueprint.buildingConstructor();
    building.position = site.position;
    SCENE.createEntity(building);
    if(building.hasTag("door")){
        SESSION.linkInternalDoor(building);
    }
    site.lootTable = null;
    site.destroy();
};
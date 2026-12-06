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
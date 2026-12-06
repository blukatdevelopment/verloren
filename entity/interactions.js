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
    	let amount = 10;
    	let source = STATS.Effect.Sources.Rest;
    	actor.stats.addEffect(STATS.Effect.MaxEnergyBuff(amount, duration, source));
    	actor.stats.addEffect(STATS.Effect.EnergyGain(amount, duration, source));
    }
    TIME.advanceToDawn();
    UTILITY.notification("You wake at dawn feeling well-rested.");
};
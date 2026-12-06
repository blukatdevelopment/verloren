/*##############################################################################
# functions to assign to an entity onInteract()
##############################################################################*/
ENTITY.Interactions = {};

ENTITY.Interactions.sleep = function(interaction){
    if(interaction.initiator == null || !interaction.initiator.hasTag("player")){
        // Only players get to accelerate time
        return;
    }
    TIME.advanceToDawn();
    UTILITY.notification("You slept until dawn.");
};
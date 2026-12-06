/*##############################################################################
# Allows the player to rest until dawn
##############################################################################*/
ENTITY.Bed = {};
ENTITY.Bed.new = function(){
    let b = ENTITY.baseEntity.new();
    b.onInteract = function(interaction){
        console.log("onInteract");
        if(interaction.initiator == null || !interaction.initiator.hasTag("player")){
            // Only players can warp time and space
            return;
        }
        TIME.advanceToDawn();
        UTILITY.notification("You slept until dawn.");
    };
    return b;
};
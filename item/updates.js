/*##############################################################################
# hold the update(actor) functions here to allow re-use across classes
##############################################################################*/
ITEMS.Updates = {};

ITEMS.Updates.ShowBuildPlacement = function(actor){
    if(actor.activeBuild == null){
        //console.log("No build selected");
        return;
    }
    console.log("Showing placement of " + actor.activeBuild.entityName);
};
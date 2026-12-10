/*##############################################################################
# Has an item that can be harvested by interacting
##############################################################################*/
ENTITY.Door = {};
ENTITY.Door.new = function(destinationName, interiorFacing, direction){
    let d = ENTITY.baseEntity.new();
    d.interiorFacing = interiorFacing;
    d.destinationName = destinationName;
    d.destinationLevelId = null;
    d.destinationDoorId = null;
    d.levelId = null;
    d.doorId = null;
    d.direction = direction;
    d.tags.push("door");
    d.onInteract = function(interaction){
        if(!d.isFacing(interaction.initiator)){
            //console.log("Not facing the right way.");
            return;
        }
        let level = SESSION.INSTANCE.getCell(d.destinationLevelId);
        if(level == null){
            console.log("Invalid level id: " +  d.destinationLevelId);
            return;
        }
        SESSION.EnterLevel(d.destinationLevelId, d.destinationDoorId);
    };
    d.getExitPosition = function(){
        let pos = d.collider.absoluteRect().center();
        pos = pos.move(d.direction, 64);
        return pos;
    };
    d.onCollide = function(collision){
        let target = collision.second.parent == d ? collision.first.parent : collision.second.parent;
        if(target == d){
            return;
        }
        if(target.hasTag("player")){
            d.onInteract({ initiator: target });
        }
    };
    d.isFacing = function(actor){
        let aPos = actor.centeredPosition();
        let dPos = d.centeredPosition();
        console.log(d.name + "," + dPos.toString() + " direction " + d.direction + " " + aPos.toString());
        switch(d.direction){
          case DIRECTIONS.north:
            return aPos.isNorthOf(dPos);
          break;
          case DIRECTIONS.south:            
            return aPos.isSouthOf(dPos);
          break;
          case DIRECTIONS.east:
            return aPos.isEastOf(dPos);
          break;
          case DIRECTIONS.west:
            return aPos.isWestOf(dPos);
          break;
        }
        return false;
    };

    return d;
};
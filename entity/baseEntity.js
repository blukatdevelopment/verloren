/*##############################################################################
# Base object for entities
##############################################################################*/

ENTITY.baseEntity = {};
ENTITY.baseEntity.new = function(){
    let be = {
        entityType: ENTITY.TYPES.Scenery,
        name: "", // Player-facing name
        entityName: "", // Refers to the constructor
        entityId: UTILITY.getNextEntityId(),
        position: new Vector2(0, 0),
        collider: new BoxCollider(),
        renderer: new SpriteRenderer(),
        label: "",
        renderLayer: GRAPHICS.RenderLayers.Default,
        tags: [],
        damageLabel: null,
        damageLabelFrames: 0,
        
        // Breakable vars
        breakable: false,
        durability: 0,
        lootTable: null,
        breakableTags: null,
        requiresBreakableTag: false,
        
        // Harvestable Vars
        harvestable: false,
        fullSprite: null,
        emptySprite: null,
        harvested: false,
        harvestItems: null,
        isUpdateNeeded: true
    };
    be.renderer.parent = be;
    be.collider.parent = be;
    be.getName = function(){ return be.name; };
    be.getEntityId = function(){
        return be.entityId;
    }
    be.update = function(){};
    be.draw = function(){
        if(!GRAPHICS.isOnScreen(be.getSpriteRect())){
            // Don't render if the entity is offscreen.
            return;
        }
        if(be.renderer == null){
            return;
        }
        if(be.harvestable){
            be.renderer.sprite = be.harvested ? be.emptySprite : be.fullSprite;
        }
        be.renderer.draw();
        if(be.getLabel() != ""){
            GRAPHICS.drawTextRelative(be.getLabel(), be.position.x, be.position.y);
        }
        if(be.damageLabel && be.damageLabel != "" && be.damageLabelFrames > 0){
            GRAPHICS.drawTextRelative(be.damageLabel, be.position.x, be.position.y + SETTINGS.defaultFontSize, "red");
            be.damageLabelFrames -= 1;
        }
    };
    be.getPosition = function(){ return be.position; };
    be.setPosition = function(newPosition){
        be.position = newPosition;
    };
    be.getCollider = function(){ return be.collider; };
    be.setCollider = function(newCollider){
        be.collider = newCollider;
        be.collider.parent = be;
    };
    be.toString = function(){
        let ret = "[";
        ret += be.name + " ID: " + be.entityId;
        ret += ", pos: " + be.position.toString();
        return ret;
    };
    be.centeredPosition = function(){
        return be.collider.absoluteRect().center();
    };
    be.onCollide = function(collision){};
    be.onInteract = function(interaction){
        if(be.harvestable){
            be.harvest(interaction);
        }
    };
    be.onAttacked = function(attackData){
        if(be.breakable){
            be.break(attackData);
        }
    };
    be.harvest = function(interaction){
        if(interaction.initiator == null
            || be.harvested
            || be.harvestItems == null
            || be.harvestItems.length == 0
        ){

            return;
        }
        let actor = interaction.initiator;
        let canHarvest = true;
        for(let item of be.harvestItems){
            if(!actor.canStoreItem(item)){
                canHarvest = false;
            }
        }
        if(!canHarvest){
            UTILITY.notification("You have no space for this item.");
            return;
        }
        for(let item of be.harvestItems){
            actor.pickUp(item.clone());
            let message = "Harvested " + item.name;
            if(item.quantity > 1){
                message += "(" + item.quantity + ")";
            }
            UTILITY.notification(message);
        }
        be.harvested = true;
    };
    be.break = function(attackData){
        if(attackData.tags == null){
            return;
        }
        let hasTag = be.breakableTags.some(tag => attackData.tags.includes(tag));
        if(!hasTag && be.requiresBreakableTag){
            return;
        }
        let damage = attackData.damage;
        be.durability += damage;
        if(be.durability < 1){
            be.destroy();
        }
        be.damageLabel = UTILITY.formatDamage(attackData.damage);
        be.damageLabelFrames = 12;
    };
    be.onKnockback = function(direction, magnitude){
        if(be.collider){
            let dest = be.position.move(direction, magnitude);
            be.collider.moveAndCollideShort(dest, true);
        }
    };
    be.die = function(){
        SCENE.destroyEntity(be);
    };
    be.pickUp = function(item){ return item.quantity; };
    be.getData = function(){
        let data = ENTITY.Data.new(be.entityName, be.position);
        return data;
    };
    be.getSpriteRect = function(){
        return be.renderer.getRect();
    };
    be.getColRect = function(){
        return be.collider.absoluteRect();
    };
    be.recenter = function(position){
        let rect = be.getSpriteRect();
        rect.recenter(position);
        be.position = rect.position;
    };
    be.colliderRecenter = function(position){
        let rect = be.collider.rect;
        let entPos = position.clone();
        entPos.x -= rect.position.x;
        entPos.y -= rect.position.y;
        entPos.x -= (rect.size.x/2);
        entPos.y -= (rect.size.y/2);
        be.position = entPos;
    };
    be.getLabel = function(){ return ""; };
    be.hasTag = function(tag){
        return be.tags.includes(tag);
    };
    be.isPlayer = function(){ return false; };
    be.dropItem = function(item, canPassivePickup){
        // Create an item stack within short range of body
        let itemStack = ENTITY.ItemStack.new(item);
        let position = be.position.clone();
        let drift = 32;
        let placed = false;
        let offset = null;
        itemStack.position = position;
        SCENE.createEntity(itemStack);
        console.log("Creating item to drop " + itemStack);
        // Position the item stack
        itemStack.collider.rigid = true;
        let iterations = 0;
        while(!placed && iterations < 1000){
          offset = new Vector2(UTILITY.randRange(-drift, drift),UTILITY.randRange(-drift, drift));
          let dropPos = offset.add(position);
          let collision = itemStack.collider.moveAndCollideShort(dropPos, true, [be.getEntityId()]);
          if(!collision){
            placed = true;
          }
          iterations++;
        }

        itemStack.collider.rigid = false;
        itemStack.canPassivePickup = canPassivePickup;

    };
    be.destroy = function(){
        if(be.lootTable){
          let loot = be.lootTable.getLoot();
          for(let item of loot){
            be.dropItem(item, true);
          }
        }
        SCENE.destroyEntity(be);
    };
    be.updateNeeded = function(){
        return be.isUpdateNeeded;
    };
    return be;
};

// Second constructor
ENTITY.baseEntity.new2 = function(name, sprite, rect){
    let be = ENTITY.baseEntity.new();
    be.name = name;
    be.entityName = name;
    be.collider.rect = rect;
    be.renderer.sprite = sprite;
    return be;
};
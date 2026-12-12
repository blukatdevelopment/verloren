/*##############################################################################
# Base object for entities
##############################################################################*/

ENTITY.baseEntity = {};
function BaseEntity(){
    this.entityType = ENTITY.TYPES.Scenery;
    this.name = ""; // Player-facing name
    this.entityName = ""; // Refers to the constructor
    this.entityId = UTILITY.getNextEntityId();
    this.position = new Vector2(0, 0);
    this.collider = new BoxCollider();
    this.renderer = new SpriteRenderer();
    this.label = "";
    this.renderLayer = GRAPHICS.RenderLayers.Default;
    this.tags = [];
    this.damageLabel = null;
    this.damageLabelFrames = 0;
    
    // Breakable vars
    this.breakable = false;
    this.durability = 0;
    this.lootTable = null;
    this.breakableTags = null;
    this.requiresBreakableTag = false;
    
    // Harvestable Vars
    this.harvestable = false;
    this.fullSprite = null;
    this.emptySprite = null;
    this.harvested = false;
    this.harvestItems = null;
    this.isUpdateNeeded = true;
    this.renderer.parent = this;
    this.collider.parent = this;
};

const BaseEntityPrototype = {
    getName(){
        return this.name; 
    },
    getEntityId(){
        return this.entityId;
    },
    update(){
        
    },
    draw(){
        if(!GRAPHICS.isOnScreen(this.getSpriteRect())){
            // Don't render if the entity is offscreen.
            return;
        }
        if(this.renderer == null){
            return;
        }
        if(this.harvestable){
            this.renderer.sprite = this.harvested ? this.emptySprite : this.fullSprite;
        }
        this.renderer.draw();
        if(this.getLabel() != ""){
            GRAPHICS.drawTextRelative(this.getLabel(), this.position.x, this.position.y);
        }
        if(this.damageLabel && this.damageLabel != "" && this.damageLabelFrames > 0){
            GRAPHICS.drawTextRelative(this.damageLabel, this.position.x, this.position.y + SETTINGS.defaultFontSize, "red");
            this.damageLabelFrames -= 1;
        }
    },
    getPosition(){ return this.position; },
    setPosition(newPosition){
        this.position = newPosition;
    },
    getCollider(){ return this.collider; },
    setCollider(newCollider){
        this.collider = newCollider;
        this.collider.parent = this;
    },
    toString(){
        let ret = "[";
        ret += this.name + " ID: " + this.entityId;
        ret += ", pos: " + this.position.toString();
        return ret;
    },
    centeredPosition(){
        return this.collider.absoluteRect().center();
    },
    onCollide(collision){},
    onInteract(interaction){
        if(this.harvestable){
            this.harvest(interaction);
        }
    },
    onAttacked(attackData){
        if(this.breakable){
            this.break(attackData);
        }
    },
    harvest(interaction){
        if(interaction.initiator == null
            || this.harvested
            || this.harvestItems == null
            || this.harvestItems.length == 0
        ){

            return;
        }
        let actor = interaction.initiator;
        let canHarvest = true;
        for(let item of this.harvestItems){
            if(!actor.canStoreItem(item)){
                canHarvest = false;
            }
        }
        if(!canHarvest){
            UTILITY.notification("You have no space for this item.");
            return;
        }
        for(let item of this.harvestItems){
            actor.pickUp(item.clone());
            let message = "Harvested " + item.name;
            if(item.quantity > 1){
                message += "(" + item.quantity + ")";
            }
            UTILITY.notification(message);
        }
        this.harvested = true;
    },
    break(attackData){
        if(attackData.tags == null){
            return;
        }
        let hasTag = this.breakableTags.some(tag => attackData.tags.includes(tag));
        if(!hasTag && this.requiresBreakableTag){
            return;
        }
        let damage = attackData.damage;
        this.durability += damage;
        if(this.durability < 1){
            this.destroy();
        }
        this.damageLabel = UTILITY.formatDamage(attackData.damage);
        this.damageLabelFrames = 12;
    },
    onKnockback(direction, magnitude){
        if(this.collider){
            let dest = this.position.move(direction, magnitude);
            this.collider.moveAndCollideShort(dest, true);
        }
    },
    die(){
        SCENE.destroyEntity(this);
    },
    pickUp(item){ return item.quantity; },
    getData(){
        let data = ENTITY.Data.new(this.entityName, this.position);
        return data;
    },
    getSpriteRect(){
        return this.renderer.getRect();
    },
    getColRect(){
        return this.collider.absoluteRect();
    },
    recenter(position){
        let rect = this.getSpriteRect();
        rect.recenter(position);
        this.position = rect.position;
    },
    colliderRecenter(position){
        let rect = this.collider.rect;
        let entPos = position.clone();
        entPos.x -= rect.position.x;
        entPos.y -= rect.position.y;
        entPos.x -= (rect.size.x/2);
        entPos.y -= (rect.size.y/2);
        this.position = entPos;
    },
    getLabel(){ return ""; },
    hasTag(tag){
        return this.tags.includes(tag);
    },
    isPlayer(){ return false; },
    dropItem(item, canPassivePickup){
        // Create an item stack within short range of body
        let itemStack = ENTITY.ItemStack.new(item);
        let position = this.position.clone();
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
          let collision = itemStack.collider.moveAndCollideShort(dropPos, true, [this.getEntityId()]);
          if(!collision){
            placed = true;
          }
          iterations++;
        }

        itemStack.collider.rigid = false;
        itemStack.canPassivePickup = canPassivePickup;

    },
    destroy(){
        if(this.lootTable){
          let loot = this.lootTable.getLoot();
          for(let item of loot){
            this.dropItem(item, true);
          }
        }
        SCENE.destroyEntity(this);
    },
    updateNeeded(){
        return this.isUpdateNeeded;
    }
};

Object.assign(BaseEntity.prototype, BaseEntityPrototype);
// Second constructor
const BaseEntity2 = function(name, sprite, rect){
    let be = new BaseEntity();
    be.name = name;
    be.entityName = name;
    be.collider.rect = rect;
    be.renderer.sprite = sprite;
    return be;
};
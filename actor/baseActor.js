/*##############################################################################
# Base object for player or non-player character
##############################################################################*/
// inherits base entity
ACTOR.new = function(){
  let atr = new BaseEntity();
  atr.agent = null;
  atr.stateMachine = null;
  atr.prevPosition = new Vector2(0, 0);
  atr.direction = DIRECTIONS.east;
  atr.prevDirection = DIRECTIONS.east;
  atr.moving = false;
  atr.prevMoving = false;
  atr.size = 32;
  atr.lockCamera = false;
  atr.attacks = [];
  atr.activeAttack = null;
  atr.cooldown = true;
  atr.stats = null;
  atr.hotbar = ITEMS.Inventory.new(9);
  atr.inventory = ITEMS.Inventory.new(27);
  atr.paperdoll = ITEMS.EquipInventory.new(9, atr);
  atr.damageLabel = null;
  atr.damageLabelFrames = 0;
  atr.itemsDrawn = false;
  atr.lootTable = false;
  atr.tags.push("actor");
  atr.agentState = {};
  atr.update = function(){
    atr.stateMachine.update();
    if(atr.hasTag("player")){
      atr.passivePickup();
    }
    atr.agent.update();
    if(atr.lockCamera && GRAPHICS.getDisplayMode() == DISPLAY_MODES.camera){
      GRAPHICS.centerCamera(new Vector2(atr.position.x, atr.position.y));
    }
    if(atr.stats){
      atr.stats.update();
    }
    if(atr.paperdoll){
      atr.paperdoll.update();
    }
  };
  atr.emitLight = function(radius){
    let rect = new Rect(
      new Vector2(0,0),
      new Vector2(radius*2, radius*2)
    );
    let centeredPos = atr.centeredPosition();
    rect.recenter(centeredPos);
    let color = GRAPHICS.Colors.Yellow15;
    let light = GRAPHICS.LightSource.new(rect, radius, color);
    SCENE.emitLight(light);
  };
  atr.move = function(direction){
    // No moving while attacking
    if(!atr.cooldown){
      return;
    }
    atr.moving = true;
    let speed = atr.stats.getAttribute(STATS.Attributes.speed);
    let dest = new Vector2(atr.position.x, atr.position.y);
    
    switch(direction){
      case DIRECTIONS.north:
        dest.y -= speed;
        atr.direction = direction;
      break;
      case DIRECTIONS.south:
        dest.y += speed;
        atr.direction = direction;
      break;
      case DIRECTIONS.east:
        dest.x += speed;
        atr.direction = direction;
      break;
      case DIRECTIONS.west:
        dest.x -= speed;
        atr.direction = direction;
      break;
    }
    atr.moveTo(dest);
    
  };
  atr.moveToward = function(point){
    if(!atr.cooldown){
      return;
    }
    atr.moving = true;
    let speed = atr.stats.getAttribute(STATS.Attributes.speed);
    let destination = atr.position.moveToward(point, speed);
    atr.moveTo(destination);
  };
  atr.moveTo = function(destination){
    let startPos = atr.position;
    if(atr.collider.moveAndCollideShort(destination, false, null)){
      return;
    }
    if(SCENE.getLevelRenderer() == null){
      return;
    }
    let physics = SCENE.getLevelRenderer().physics;
    if(physics == null || physics.grid == null){
      return;
    }
    let grid = physics.grid;
    let startCellIndex = grid.posToCellIndex(startPos);
    let endCellIndex = grid.posToCellIndex(destination);
    if(startCellIndex == endCellIndex){
      // No need to update grid
      return;
    }
    atr.position = startPos;
    grid.removeCollider(atr.collider);
    atr.position = destination;
    grid.addCollider(atr.collider);
  };
  atr.destroyItem = function(item){
    atr.hotbar.removeItem(item);
    atr.inventory.removeItem(item);
  };
  atr.draw = function(){
    if(!GRAPHICS.isOnScreen(atr.getSpriteRect())){
      // Don't render when off screen
      return;
    }
    atr.animator.update(atr.position.x, atr.position.y);
    if(atr.label != ""){
      GRAPHICS.drawTextRelative(atr.label, atr.position.x, atr.position.y + atr.size + SETTINGS.defaultFontSize);
    }
    if(atr.damageLabel && atr.damageLabel != "" && atr.damageLabelFrames > 0){
      GRAPHICS.drawTextRelative(atr.damageLabel, atr.position.x, atr.position.y + SETTINGS.defaultFontSize, "red");
    }
    if(atr.damageLabelFrames > 0){
      atr.damageLabelFrames -= 1;
    }
    if(atr.stats == null){
      return;
    }
    let lightRadius = atr.stats.getAttribute(STATS.Attributes.lightRadius);
    if(lightRadius > 0){
      atr.emitLight(lightRadius);
    }
  };
  atr.toggleItemsDrawn = function(){
    if(atr.itemsDrawn){
      atr.itemsDrawn = false;
      UTILITY.notification("Items are now stashed");
    }
    else{
      let handItem = atr.paperdoll.slots[GEAR.slotIndices.hand];
      let offHandItem = atr.paperdoll.slots[GEAR.slotIndices.offHand];
      // Only draw your items if you have items to draw    
      if(handItem || offHandItem){
        atr.itemsDrawn = true;
        UTILITY.notification("Items are now drawn");  
      }
      
    }
  };
  // Left click
  atr.primaryAction = function(){
    let inRange = atr.cursorInRange();
    if(atr.itemsDrawn && atr.paperdoll.slots[GEAR.slotIndices.hand]){
      atr.useHandItem();
    }
    else{
      // Melee Attack
      atr.attack(atr.activeAttack);
    }
  };
  // Right click
  atr.secondaryAction = function(){
    let inRange = atr.cursorInRange();
    if(atr.itemsDrawn){
      atr.useOffhandItem();
    }
    else if(inRange){
        let point = INPUT.getMousePosition();
        point.x = GRAPHICS.downScale(point.x);
        point.y = GRAPHICS.downScale(point.y);
        let worldPoint = GRAPHICS.getWorldPoint(point);
        atr.interactAtPoint(worldPoint);
    }
  };
  atr.useHandItem = function(){
    let handItem = atr.paperdoll.slots[GEAR.slotIndices.hand];
    if(handItem){
      handItem.primaryUse(handItem, atr);
    }
  };
  atr.useOffhandItem = function(){
    let handItem = atr.paperdoll.slots[GEAR.slotIndices.hand];
    let offHandItem = atr.paperdoll.slots[GEAR.slotIndices.offHand];
    if(handItem == null && offHandItem == null){
      return; // Nothing to do
    }
    if(offHandItem == null){
      handItem.secondaryUse(handItem, atr);
    }
    else{
      offHandItem.primaryUse(offHandItem, atr);
    }
  };
  atr.attack = function(attack){
    if(!atr.cooldown){
      return;
    }
    if(!atr.stats.consumeEnergy(attack.energyCost)){
      // No energy to perform attack
      return;
    }
    let atk = attack;

    // Execute immediately
    atr.cooldown = false;
    atr.stateMachine.startAttack(atk);

    // Execute attack hitscans at specific timing.
    for(let damageFrame of atk.damageFrames){
      if(damageFrame == 0){
        // Deal damage now
        atr.attackHitscan(atk);
      }
      else{
        // Deal damage later
        UTILITY.delayExecute(damageFrame, () => {
          atr.attackHitscan(atk);
        });
      }
    }
    
    // Execute at end of attack
    UTILITY.delayExecute(atk.frames, () => {
      atr.cooldown = true;
    });
  };
  atr.sprint = function(){
    if(atr.stats == null
      || atr.stats.getEffect(STATS.Effect.Names.SprintBuff, STATS.Effect.Sources.Body)
      || !atr.stats.consumeEnergy(2)){
      // Stats don't exist, you're alreadys printing, or you can't afford to continue
      return;
    }
    atr.stats.addEffect(STATS.Effect.SprintBuff());
  };
  atr.haltSprint = function(){
    if(atr.stats == null){
      return;
    }
    atr.stats.removeEffect(STATS.Effect.Names.SprintBuff, STATS.Effect.Sources.Body);
  };
  atr.attackHitscan = function(atk){

    let dest = atr.centeredPosition().move(atr.direction, atr.size);
    let rect = new Rect(new Vector2(0,0), new Vector2(atr.size, atr.size));
    rect.recenter(dest);

    let colliders = atr.collider.controller.rectHitScan([atr.getEntityId()], rect);
    let attackData = STATS.AttackData.new(atr.direction, atk.getDamage(), atr, { knockback: 10, tags:  atk.tags});
    for(let cl of colliders){
      cl.parent.onAttacked(attackData);
    }
  };
  atr.interact = function(){
    let dest = atr.centeredPosition().move(atr.direction, atr.size);
    let rect = new Rect(new Vector2(0,0), new Vector2(atr.size, atr.size));
    rect.recenter(dest);

    let colliders = atr.collider.controller.rectHitScan([atr.getEntityId()], rect);
    for(let cl of colliders){
      cl.parent.onInteract(UTILITY.Interaction.new(atr, cl.parent));
    }
  };
  atr.interactAtPoint = function(point){
    let halfSize = atr.size/2;
    let rect = new Rect(new Vector2(0,0), new Vector2(halfSize, halfSize));
    rect.recenter(point);

    let colliders = atr.collider.controller.rectHitScan([atr.getEntityId()], rect);
    for(let cl of colliders){
      cl.parent.onInteract(UTILITY.Interaction.new(atr, cl.parent));
    }
  };
  atr.onCollide = function(collision){};
  atr.onAttacked = function(attackData){
    if(atr.stats == null){
      return;
    }

    let damageDealt = atr.stats.receiveAttack(attackData);
    
    atr.damageLabel = UTILITY.formatDamage(damageDealt);
    atr.damageLabelFrames = 12;

    let health = atr.stats.getStat(STATS.Resources.health);
    if(health.value < 1){
      atr.destroy();
    }
    if(attackData.knockback > 0){
      //console.log("Being knocked back in direction" + attackData.direction);
      atr.onKnockback(attackData.direction, attackData.knockback);
    }
  };
  atr.onInteract = function(interaction){};
  atr.cursorInRange = function(){
    let pos = GRAPHICS.getWorldCursor();
    let actorPos = atr.centeredPosition();
    let distance = pos.distance(actorPos);
    return distance < SETTINGS.interactionRange;
  };
  atr.pickUp = function(_item){
    let quantityLeft = _item.quantity;
    let item = _item.clone();
    //console.log("stashing " + item.quantity + " into hotbar");
    quantityLeft = atr.hotbar.pickUp(item);

    if(quantityLeft > 0){
      item = _item.clone();
      item.quantity = quantityLeft;
      quantityLeft = atr.inventory.pickUp(item);

    }
    return quantityLeft;
  };
  atr.useItem = function(){
    let item = atr.hotbar.getActiveItem();
    if(item == null){
      return;
    }
    item.use(atr);
  };
  atr.eat = function(item){
    if(!atr.canEat(item)){
      return;
    }
    atr.stats.addEffects(item.effects);
  }
  atr.canEat = function(item){
    if(item.type != ITEMS.Types.Food){
      return false;
    }
    if(atr.getActiveFoods().length > 2){
      UTILITY.notification("You're full.");
      return false;
    }
    for(let food of atr.getActiveFoods()){
      if(food.name == item.name){
        UTILITY.notification("You can't eat more of that food right now.");
        return false;
      }
    }
    return true;
  };
  atr.getActiveFoods = function(){
    return atr.stats.getActiveFoods();
  };
  atr.getSpriteRect = function(){
    return new Rect(
      atr.position,
      atr.animator.getSize()
    );
  };
  atr.toString = function(){
    let str = "[";
    str += "ID: " + atr.entityId;
    str += ", pos: " + atr.position.toString();
    str += "]";
    return str;
  };
  atr.equipFromHotbar = function(item, slot){
    if(item == null || slot == null){
      return;
    }
    if(atr.paperdoll.getItem(slot)){
      return; // Slot is full. Don't replace.
    }
    if(!atr.hotbar.containsItem(item)){
      console.log("item is not in hotbar");
      return; // This item's not in the hotbar
    }
    atr.paperdoll.setItem(slot, item);
    atr.hotbar.removeItem(item);

    UTILITY.notification("Equipped " + item.name);
    return true;
  };
  atr.equip = function(item, slot, suppressNotifications){
    if(item == null){
      return;
    }
    if(suppressNotifications == null){
      suppressNotifications = false;
    }
    if(!suppressNotifications){
      UTILITY.notification("Equipped " + item.name);
    }

    if(item.effects){
      atr.stats.addEffects(item.effects);  
    }

    if(!suppressNotifications && slot == GEAR.slotIndices.hand || slot == GEAR.slotIndices.offHand){
      if(!atr.itemsDrawn){
        // Draw your item on equip
        atr.toggleItemsDrawn();
      }
    }
  };
  atr.unequip = function(item){
    if(item == null){
      return;
    }
    UTILITY.notification("Unequipped " + item.name);
    if(item.effects == null){
      return;
    }
    for(let effect of item.effects){
      atr.stats.removeEffect(effect.name, effect.source);
    }
    let handItem = atr.paperdoll.slots[GEAR.slotIndices.hand];
    let offHandItem = atr.paperdoll.slots[GEAR.slotIndices.offHand];  
    // If you have no items, you have nothing to have drawn
    if(atr.itemsDrawn && handItem == null && offHandItem == null){
      atr.toggleItemsDrawn();
    }
  };
  atr.canStoreItem = function(item){
    let spaceNeeded = item.quantity;
    let spaceAvailable = 0;
    spaceAvailable += atr.hotbar.getAvailableSpaceForItem(item);
    spaceAvailable += atr.inventory.getAvailableSpaceForItem(item);
    return spaceNeeded <= spaceAvailable;
  };
  atr.canCraft = function(recipe){
    for(let ingredient of recipe.ingredients){
      if(ingredient.quantity > atr.queryItemQuantity(ingredient.itemName)){
        return false;
      }
    }
    let product = ITEMS.getByName(recipe.product.itemName);
    product.quantity = recipe.product.quantity;
    if(!atr.canStoreItem(product)){
      return false;
    }
    return true;
  };
  atr.craft = function(recipe){
    if(!atr.canCraft(recipe)){
      return;
    }
    for(let ingredient of recipe.ingredients){
      atr.removeItemQuantity(ingredient.itemName, ingredient.quantity);
    }
    let product = ITEMS.getByName(recipe.product.itemName);
    product.quantity = recipe.product.quantity;
    atr.pickUp(product);
    let text = "Crafted " + product.name;
    if(product.quantity > 1){
      text += "(" + product.quantity + ")";
    }
    UTILITY.notification(text);
  };
  atr.queryItemQuantity = function(itemName){
    let quantity = 0;
    quantity += atr.inventory.queryItemQuantity(itemName);
    quantity += atr.hotbar.queryItemQuantity(itemName);
    return quantity;
  };
  atr.removeItemQuantity = function(itemName, quantity){
    let quantityLeft = quantity;
    quantityLeft = atr.inventory.removeItemQuantity(itemName, quantityLeft);
    quantityLeft = atr.hotbar.removeItemQuantity(itemName, quantityLeft);
  };
  atr.removeSelected = function(quantity){
    if(atr.activeItem() == null){
      return;
    }
    let item = atr.activeItem();
    item.quantity -= quantity;
    if(item.quantity > 0){
      return;
    }
    let slot = atr.hotbar.activeSlot;
    atr.hotbar.setItem(slot, null);
  };
  atr.activeItem = function(){
    return atr.hotbar.getActiveItem();
  };
  atr.drawnItems = function(){
    let items = [];
    let handItem = atr.paperdoll.getItem(GEAR.slotIndices.hand);
    if(handItem){
      items.push(handItem);
    }
    let offHandItem = atr.paperdoll.getItem(GEAR.slotIndices.offHand);
    if(offHandItem){
      items.push(offHanditem);
    }
    return items;
  };
  atr.passivePickup = function(){
    let itemStacks = atr.getPassivePickupStacks();
    let aPos = atr.centeredPosition();
    for(let stack of itemStacks){
      if(aPos.distance(stack.position) < 10){
        stack.onInteract({ initiator: atr });
      }
      else{
        stack.position = stack.position.moveToward(aPos, 4);
      }
    }
  };
  atr.getPassivePickupStacks = function(){
    let pickupRange = 32;
    let rect = new Rect(
      atr.centeredPosition(), 
      new Vector2(pickupRange, pickupRange)
    );
    rect.position.x -= pickupRange/2;
    rect.position.y -= pickupRange/2;
    let itemStacks = [];
    let colliders = atr.collider.controller.rectHitScan([atr.getEntityId()], rect);
    for(let cl of colliders){
      if(cl.parent && cl.parent.hasTag("itemStack") && cl.parent.canPassivePickup){
        itemStacks.push(cl.parent);
      }
    }
    return itemStacks;
  };
  atr.scanForActors = function(){
    let vision = atr.visionDistance;
    let rect = new Rect(new Vector2(0,0), new Vector2(vision, vision));
    rect.recenter(atr.centeredPosition());

    let ret = [];
    let colliders = atr.collider.controller.rectHitScan([atr.getEntityId()], rect);  
    for(let cl of colliders){
      if(cl.parent && cl.parent.hasTag("actor")){
        ret.push(cl.parent);
      }
    }
    return ret;
  };
  atr.scanForEnemies = function(){
    let ret = [];
    for(let actor of atr.scanForActors()){
      if(atr.isEnemy(actor)){
        ret.push(actor);
      }
    }
    return ret;
  };
  atr.isEnemy = function(actor){
    console.log(actor.name);
    return actor.hasTag("player");
  };
  return atr;
};
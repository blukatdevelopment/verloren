/*##############################################################################
# hold the use(actor) functions here to allow re-use across classes
##############################################################################*/
ITEMS.Uses = {};

// item.primaryUse or item.secondaryUse
ITEMS.Uses.Cultivate = function(item, actor){
	if(actor == null || !actor.cursorInRange()){
		return;
	}
	let cursor = GRAPHICS.getWorldCursor();
	if(cursor == null){
		return;
	}
	cursor = cursor.snapToGrid(16);
	let rect = new Rect(cursor.clone(), new Vector2(8, 8));
	rect.position.x += 4;
	rect.position.y += 4;
	let colliders = actor.collider.controller.rectHitScan([actor.getEntityId()], rect);
	for(let collider of colliders){
		if(collider.parent && collider.parent.entityName == ENTITY.ENTITIES.Plot){
			return;
		}
	}

	if(Object.hasOwn(item, "energyCost") && item.energyCost){
		if(!actor.stats.consumeEnergy(item.energyCost)){
			return;
		}
	}
	else{
		console.log(item);
	}
	let plot = ENTITYFACTORY.Plot();
	plot.position = cursor;
	SCENE.createEntity(plot);

};

ITEMS.Uses.placeGrassBed = function(actor){
	let bed = ENTITYFACTORY.GrassBed();
	if(ITEMS.Uses.placeEntity(actor, bed)){
		actor.removeSelected(1);
	}
}

// item.use
ITEMS.Uses.placeEntity = function(actor, entity){
	if(actor == null || !actor.cursorInRange()){
		return false;
	}
	let cursor = GRAPHICS.getWorldCursor();
	if(cursor == null){
		return false;
	}
	cursor = cursor.snapToGrid(16);
	
	// Do a hitscan for placement
	let rect = new Rect(
		cursor,
		entity.collider.rect.size
	);
	let colliders = actor.collider.controller.rectHitScan([], rect);
	for(let collider of colliders){
		if(collider.rigid){
			return false;
		}
	}

	entity.position = cursor;
	SCENE.createEntity(entity);
	return true;
};

// Primary use
ITEMS.Uses.startBuild = function(item, actor){
	if(actor == null || actor.blueprint == null){
		return;
	}
	let structure = actor.blueprint.constructor();
	let buildSite = ENTITYFACTORY.BuildSite();
	buildSite.blueprint = actor.blueprint;
	buildSite.lootTable = ITEMS.Inventory.new(actor.blueprint.materials.length);
	buildSite.inventory = buildSite.lootTable;
	buildSite.inventory.ignoreStackSize = true;
	if(ITEMS.Uses.placeEntity(actor, buildSite)){
		console.log("Successfully placed " + actor.blueprint.name);
	}
};

// Secondary Use
ITEMS.Uses.openBuildMenu = function(item, actor){
	UI.openMenu(MENUS.Build);
	//actor.blueprint = BUILDING.GetByName(BUILDING.BlueprintNames.Hovel);
	//console.log("Setting activeBuild to " + actor.blueprint.name);
};
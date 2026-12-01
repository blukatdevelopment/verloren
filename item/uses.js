/*##############################################################################
# hold the use(actor) functions here to allow re-use across classes
##############################################################################*/
ITEMS.Uses = {};

ITEMS.Uses.Cultivate = function(item, actor){
	if(actor == null || !actor.cursorInRange()){
		return;
	}
	let cursor = GRAPHICS.getWorldCursor();
	if(cursor == null){
		return;
	}
	cursor = cursor.snapToGrid(16);
	let rect = SHAPES.RECT.new(cursor.clone(), VECTOR2.new(8, 8));
	rect.position.x += 4;
	rect.position.y += 4;
	let colliders = actor.collider.controller.rectHitScan([actor.getEntityId()], rect);
	for(let collider of colliders){
		if(collider.parent && collider.parent.entityName == ENTITY.ENTITIES.Plot){
			let pos = collider.absoluteRect().position;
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
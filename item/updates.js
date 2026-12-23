/*##############################################################################
# hold the update(actor) functions here to allow re-use across classes
##############################################################################*/
ITEMS.Updates = {};

ITEMS.Updates.ShowBuildPlacement = function(actor){
    if(actor.blueprint == null || actor.blueprint.sprite == null){
        //console.log("Not rendering blueprint");
        return;
    }
    let sprite = actor.blueprint.sprite;
    let cursor = GRAPHICS.getWorldCursor();
	if(cursor == null){
		return;
	}
	cursor = cursor.snapToGrid(16);
	let screenCursor = GRAPHICS.relativeToCamera(cursor);
	let levelRenderer = SCENE.getLevelRenderer();
	if(levelRenderer == null){
		return;
	}
	let color = GRAPHICS.Colors.Green50;
	let canPlace = actor.cursorInRange();
	let rect = actor.blueprint.instance.collider.absoluteRect();
	rect.position = cursor;
	if(canPlace){
		let colliders = actor.collider.controller.rectHitScan([], rect);
		for(let collider of colliders){
			if(collider.rigid){
				canPlace = false;
			}
		}
	}
	if(!canPlace){
		color = GRAPHICS.Colors.Red50;
	}
	levelRenderer.queueDrawTask(() => {
		console.log("Rendering blueprint");
		SPRITES.renderSprite(
			cursor.x,
			cursor.y,
			sprite.index,
			sprite.sheet
		);
		GRAPHICS.fillBox(
			screenCursor.x,
			screenCursor.y,
			sprite.sheet.cellResolutionX,
			sprite.sheet.cellResolutionY,
			color
		);
	});
};
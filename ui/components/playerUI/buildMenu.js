/*##############################################################################
# Menu to pick a blueprint to place
##############################################################################*/
UI.COMPONENTS.BuildMenu = {};
UI.COMPONENTS.BuildMenu.new = function(manager){
	let bm = {};
	bm.init = function(){
		bm.rect = new Rect(
			new Vector2(123, 128),
			new Vector2(155, 200)
		);
		bm.pageSize = 10;
		bm.panel = UI.COMPONENTS.Panel.new(bm.rect);
        bm.buildButton = UI.COMPONENTS.TextButton.new(
	        new Rect(
	            new Vector2(bm.rect.position.x, bm.rect.position.y+180),
	            new Vector2(155,20)
	        ),
	        "Build",
	        () => { bm.build(); }
	    );
        bm.select = UI.COMPONENTS.ScrollSelect.new(
	        new Rect(
	            new Vector2(bm.rect.position.x, bm.rect.position.y),
	            new Vector2(155,180)
	        ),
	        bm.getBlueprintNames(),
	        bm.pageSize
	    );
        bm.closed = true;
	};
	bm.update = function(){
		if(bm.closed){
			// TODO: Refresh blueprints
			bm.closed = false;
		}
		bm.select.update();
		bm.buildButton.update();
	};
	bm.draw = function(){
		bm.panel.draw();
		bm.select.draw();
		bm.buildButton.draw();
	};
	bm.getBlueprintNames = function(){
		let player = SCENE.getPlayerOne();
		let names = [];
		// TODO: Check if blueprint is available
		for(let blueprint of BUILDING.Blueprints){
			names.push(blueprint.name);
		}
		return names;
	};
	bm.build = function(){
		let selected = bm.select.getSelected();
		if(selected){
			console.log("Selected blueprint: " + selected);

		}
		let blueprint = BUILDING.GetByName(selected);
		console.log(blueprint);
		SCENE.getPlayerOne().blueprint = blueprint;
		UI.openMenu(MENUS.None);
	};
	bm.init();
	return bm;
};
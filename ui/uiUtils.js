UI.openMenu = function(menuName){
	let levelRenderer = SCENE.getLevelRenderer();
	if(levelRenderer == null){
		console.log("Levelrenderer null");
		return;
	}
	let manager = levelRenderer.ui;
	if(manager == null){
		console.log("Player UI null");
		return;
	}
	manager.setActiveMenu(menuName);
	if(menuName == MENUS.None){
		SCENE.setGameState(GAMESTATES.play);
	}
	else{
		SCENE.setGameState(GAMESTATES.playerMenus);
	}
};
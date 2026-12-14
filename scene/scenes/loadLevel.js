SCENE.SCENES.LoadLevel = function(){
	let ll = SCENE.SCENES.BaseScene();
	ll.name = SCENES.loadLevel;
	ll.init = false;
	ll.generating = false;
	ll.level = null;
	ll.loadingLabel = UI.COMPONENTS.TextLabel.new(
        new Rect(new Vector2(200,200), new Vector2(200,200)),
        "Loading Level",
        null,
        null
    );
	ll.update = function(){
		GRAPHICS.clearCanvas();

		if(ll.level == null){
			ll.level = SESSION.ActiveLevel();
			console.log("Active level is " + ll.level);
			if(ll.level.featureGenerator != null){
				console.log("featureGenerator was not null");
				ll.generating = true;
				ll.builder = WORLD.Cell.Builder.new(ll.level.featureGenerator);
				ll.level.featureGenerator = null;
			}
			else{
				console.log( ll.level.name + " featureGenerator was null");
			}
		}

		if(ll.generating){
			ll.builder.buildStep();
			if(ll.builder.finished){
				ll.generating = false;
			}
		}
		else{
			ll.level = null;
			SCENE.setActiveScene(SCENE.SCENES.Game());
		}
		ll.loadingLabel.draw();
	};
	console.log("loadLevel scene constructor");
	return ll;
};
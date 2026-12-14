/*##############################################################################
# Scene: New Game Menu
##############################################################################*/
SCENE.SCENES.NewGame = function(){
    let ng = SCENE.SCENES.BaseScene();
    ng.name = SCENES.newGame;
    ng.builder = WORLD.Builder.new();
    ng.loadingLabel = UI.COMPONENTS.TextLabel.new(
        new Rect(new Vector2(200,200), new Vector2(200,200)),
        "Generating World",
        null,
        null
    );
    ng.update = function(){
        GRAPHICS.clearCanvas();
        if(ng.loading){
            ng.loadingLabel.text = ng.builder.loadingLabel();
            if(!ng.builder.isDone){
                ng.builder.buildStep();    
            }
            else{
                SCENE.setActiveScene(SCENE.SCENES.LoadLevel());
            }
        }
        else{
            ng.newGame();
        };
        ng.loadingLabel.draw();
    };
    ng.newGame = function(){
        if(SETTINGS.debugLevel){
            SESSION.LoadDebugLevel();
            return;
        }
        ng.loading = true;
    };
    return ng;
};
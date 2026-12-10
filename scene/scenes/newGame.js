/*##############################################################################
# Scene: New Game Menu
##############################################################################*/
SCENE.SCENES.NewGame = function(){
    let ng = SCENE.SCENES.BaseScene();
    ng.name = SCENES.newGame;
    ng.builder = WORLD.Builder.new();
    ng.loadingLabel = UI.COMPONENTS.TextLabel.new(
        SHAPES.RECT.new(VECTOR2.new(200,200), VECTOR2.new(200,200)),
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
                SCENE.setActiveScene(SCENE.SCENES.Game());
            }
        }
        else{
            ng.newGame();
        };
        ng.loadingLabel.draw();
    };
    ng.newGame = function(){
        SESSION.NewGame();
        return;
        ng.loading = true;
    };
    return ng;
};
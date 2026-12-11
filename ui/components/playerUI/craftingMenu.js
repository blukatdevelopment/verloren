/*##############################################################################
# Base for other UI components
##############################################################################*/
UI.COMPONENTS.CraftingMenu = {}; 
UI.COMPONENTS.CraftingMenu.new = function(manager){
    let cm = {};
    cm.init = function(){
        cm.rect = SHAPES.RECT.new(
            new Vector2(123,128),
            new Vector2(155,200)
        );
        cm.pageSize = 10;
        cm.refreshRecipes();
        cm.panel = UI.COMPONENTS.Panel.new(cm.rect);
        cm.nextButton = UI.COMPONENTS.TextButton.new(
            SHAPES.RECT.new(
                new Vector2(278, 288),
                new Vector2(41,20)
            ),
            "Next",
            () => { cm.page.nextPage(); }
        );
        cm.prevButton = UI.COMPONENTS.TextButton.new(
            SHAPES.RECT.new(
                new Vector2(278, 308),
                new Vector2(41,20)
            ),
            "Previous",
            () => { cm.page.previousPage(); }
        );
        cm.closed = true;
    };
    cm.update = function(){
        if(cm.closed){
            cm.refreshRecipes();
            cm.closed = false;
        }
        for(let recipe of cm.page.getPageElements()){
            recipe.update();
        }
        cm.nextButton.update();
        cm.prevButton.update();
    };
    cm.draw = function(){
        cm.panel.draw();
        cm.nextButton.draw();
        cm.prevButton.draw();
        let recipeHeight = 20;

        let recipes = cm.page.getPageElements();
        for(let i = 0; i < cm.pageSize; i++){
            if(i < recipes.length){
                let recipePos = cm.rect.position.clone();
                recipePos.y += i* recipeHeight;
                recipes[i].draw(recipePos);
            }
        }
    };
    cm.getRecipeComponents = function(){
        let player = SCENE.getPlayerOne();
        let components = [];
        for(let recipe of CRAFTING.Recipes){
            if(actor == null || player.canCraft(recipe)){
                components.push(UI.COMPONENTS.Recipe.new(cm, recipe));
            }
        }
        return components;
    };
    cm.refreshRecipes = function(){
        cm.page = UTILITY.PagedArray.new(cm.getRecipeComponents(), cm.pageSize);
    };
    cm.init();
    return cm;
};
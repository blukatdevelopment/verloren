CRAFTING.Config.starterPack = function(){
    let recipes = [];

    CRAFTING.RecipeNames.Torch = "Torch";
    recipes.push(CRAFTING.Recipe.new(
        CRAFTING.RecipeNames.Torch,
        [
            CRAFTING.Ingredient.new(ITEMS.Names.Resin, 1),
            CRAFTING.Ingredient.new(ITEMS.Names.Stick, 1)
        ],
        CRAFTING.Ingredient.new(ITEMS.Names.Torch, 1)
    ));

    CRAFTING.RecipeNames.FlintAxe = "FlintAxe";
    recipes.push(CRAFTING.Recipe.new(
        CRAFTING.RecipeNames.FlintAxe,
        [
            CRAFTING.Ingredient.new(ITEMS.Names.Flint, 1),
            CRAFTING.Ingredient.new(ITEMS.Names.Stick, 1)
        ],
        CRAFTING.Ingredient.new(ITEMS.Names.FlintAxe, 1)
    ));

    CRAFTING.RecipeNames.LeatherTunic = "LeatherTunic";
    recipes.push(CRAFTING.Recipe.new(
        CRAFTING.RecipeNames.LeatherTunic,
        [
            CRAFTING.Ingredient.new(ITEMS.Names.Leather, 3)
        ],
        CRAFTING.Ingredient.new(ITEMS.Names.LeatherTunic, 1)
    ));

    CRAFTING.RecipeNames.LeatherLeggings = "LeatherLeggings";
    recipes.push(CRAFTING.Recipe.new(
        CRAFTING.RecipeNames.LeatherLeggings,
        [
            CRAFTING.Ingredient.new(ITEMS.Names.Leather, 3)
        ],
        CRAFTING.Ingredient.new(ITEMS.Names.LeatherLeggings, 1)
    ));

    CRAFTING.RecipeNames.Cultivator = "Cultivator";
    recipes.push(CRAFTING.Recipe.new(
        CRAFTING.RecipeNames.Cultivator,
        [
            CRAFTING.Ingredient.new(ITEMS.Names.Stick, 3)
        ],
        CRAFTING.Ingredient.new(ITEMS.Names.Cultivator, 1)
    ));

    CRAFTING.RecipeNames.StonePickaxe = "StonePickaxe";
    recipes.push(CRAFTING.Recipe.new(
        CRAFTING.RecipeNames.Cultivator,
        [
            CRAFTING.Ingredient.new(ITEMS.Names.Rock, 1),
            CRAFTING.Ingredient.new(ITEMS.Names.Stick, 1)
        ],
        CRAFTING.Ingredient.new(ITEMS.Names.StonePickaxe, 1)
    ));

    CRAFTING.RecipeNames.FlintKnife = "FlintKnife";
    recipes.push(CRAFTING.Recipe.new(
        CRAFTING.RecipeNames.Cultivator,
        [
            CRAFTING.Ingredient.new(ITEMS.Names.Flint, 1),
            CRAFTING.Ingredient.new(ITEMS.Names.Leather, 1)
        ],
        CRAFTING.Ingredient.new(ITEMS.Names.FlintKnife, 1)
    ));

    CRAFTING.RecipeNames.Rope = "Rope";
    recipes.push(CRAFTING.Recipe.new(
        CRAFTING.RecipeNames.Cultivator,
        [
            CRAFTING.Ingredient.new(ITEMS.Names.Fiber, 10)
        ],
        CRAFTING.Ingredient.new(ITEMS.Names.Rope, 1)
    ));
    
    return recipes;
};
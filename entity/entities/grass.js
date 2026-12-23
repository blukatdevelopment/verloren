/*##############################################################################
# Scenery to be used in the grass biome
##############################################################################*/

// Make the function and entity names match, please
ENTITY.ENTITIES.Bush = "Bush";
ENTITYFACTORY.Bush = function(){
    let ent = BaseEntity2(
        ENTITY.ENTITIES.Bush,
        SPRITES.static.scenery64.bush,
        new Rect(new Vector2(0, 30), new Vector2(64, 8))
    );

    ent.breakable = true;
    ent.requiresBreakableTag = false;
    ent.durability = 12;
    ent.breakableTags = [STATS.AttackTags.Slashing];
    ent.lootTable = ITEMS.LootTable.new();
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Stick), 3, 1);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Fiber), 2, 1);


    ent.isUpdateNeeded = false;
    return ent;
};

ENTITY.ENTITIES.BerryBush = "BerryBush";
ENTITYFACTORY.BerryBush = function(){
    let ent = BaseEntity2(
        ENTITY.ENTITIES.BerryBush,
        SPRITES.static.scenery64.berryBush,
        new Rect(new Vector2(0, 30), new Vector2(64, 8))
    );
    
    ent.breakable = true;
    ent.requiresBreakableTag = false;
    ent.durability = 12;
    ent.breakableTags = [STATS.AttackTags.Slashing];
    ent.lootTable = ITEMS.LootTable.new();
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Stick), 3, 1);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Fiber), 2, 1);


    ent.harvestable = true;
    ent.harvested = false;
    ent.harvestItems = [ITEMS.create(ITEMS.Names.RedBerry, 1, null)];
    ent.fullSprite = SPRITES.static.scenery64.berryBush;
    ent.emptySprite = SPRITES.static.scenery64.bush;
    return ent;
};

ENTITY.ENTITIES.BirchTree = "BirchTree";
ENTITYFACTORY.BirchTree = function(){
    let ent = BaseEntity2(
        ENTITY.ENTITIES.BirchTree,
        SPRITES.static.scenery64.tree,
        new Rect(new Vector2(24,36), new Vector2(8,8))
    );
    
    ent.breakable = true;
    ent.durability = 120;
    ent.breakableTags = [STATS.AttackTags.Axe];
    ent.lootTable = ITEMS.LootTable.new();
    ent.requiresBreakableTag = false;
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Apple), 20, 1);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Resin), 1, 5);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    ent.isUpdateNeeded = false;
    return ent;
};

ENTITY.ENTITIES.SlimePit = "SlimePit";
ENTITYFACTORY.SlimePit = function(){
    let ent = BaseEntity2(
        ENTITY.ENTITIES.SlimePit,
        SPRITES.static.scenery64.slimepit,
        new Rect(new Vector2(24,24), new Vector2(8,8))
    );
    return ent;
};

ENTITY.ENTITIES.Boulder = "Boulder";
ENTITYFACTORY.Boulder = function(){
    // Configure base entity
    let ent = BaseEntity2(
        ENTITY.ENTITIES.Boulder,
        SPRITES.static.scenery64.boulder,
        new Rect(new Vector2(0,0), new Vector2(64,64)) 
    );

    // Make breakable
    ent.breakable = true;
    ent.durability = 120;
    ent.breakableTags = [STATS.AttackTags.Pickaxe];
    ent.requiresBreakableTag = true;
    ent.lootTable = ITEMS.LootTable.new();
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Flint), 5, 1);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Flint), 5, 1);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Flint), 5, 1);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Flint), 5, 1);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    ent.isUpdateNeeded = false;
    return ent;
};

ENTITY.ENTITIES.Grass = "Grass";
ENTITYFACTORY.Grass = function(){
    let ent = BaseEntity2(
        ENTITY.ENTITIES.Grass,
        SPRITES.static.items.Grass,
        new Rect(new Vector2(0,0), new Vector2(16,16)) 
    );
    ent.collider.rigid = false;


    ent.breakable = true;
    ent.requiresBreakableTag = false;
    ent.durability = 12;
    ent.breakableTags = [STATS.AttackTags.Slashing];
    ent.lootTable = ITEMS.LootTable.new();
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.MixedSeeds), 5, 1);
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Fiber), 2, 1);
    ent.isUpdateNeeded = false;
    return ent;
};

ENTITY.ENTITIES.GrassBed = "GrassBed";
ENTITYFACTORY.GrassBed = function(){
    let ent = new BaseEntity();
    ent.renderer.sprite = SPRITES.static.assets32.GrassBed;
    ent.collider.rect = new Rect(
        new Vector2(0,0),
        new Vector2(32,32)
    );


    ent.breakable = true;
    ent.requiresBreakableTag = false;
    ent.durability = 24;
    ent.breakableTags = [STATS.AttackTags.Slashing];
    ent.lootTable = ITEMS.LootTable.new();
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Fiber), 1, 20);
    ent.isUpdateNeeded = false;


    ent.onInteract = ENTITY.Interactions.sleep;
    ent.collider.rigid = false;
    ent.name = ENTITY.ENTITIES.GrassBed
    ent.entityName = ENTITY.ENTITIES.GrassBed;
    return ent;
};

ENTITY.ENTITIES.Hovel = "Hovel";
ENTITYFACTORY.Hovel = function(){
    let ent = ENTITY.Door.new("Cave", true, DIRECTIONS.south);
    ent.renderer.sprite = SPRITES.static.scenery64.hovel;
    ent.collider.rect = new Rect(
        new Vector2(0,0),
        new Vector2(64,48)
    );
    ent.collider.rigid = true;

    ent.breakable = true;
    ent.requiresBreakableTag = false;
    ent.durability = 240;
    ent.breakableTags = [];
    ent.lootTable = ITEMS.LootTable.new();
    ent.lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 40);
    ent.isUpdateNeeded = false;


    ent.name = ENTITY.ENTITIES.Hovel;
    ent.entityName = ENTITY.ENTITIES.Hovel;
    return ent;
};

ENTITY.ENTITIES.BuildSite = "BuildSite";
ENTITYFACTORY.BuildSite = function(){
    let ent = new BaseEntity();
    ent.renderer.sprite = SPRITES.static.scenery64.buildSite;
    ent.collider.rect = new Rect(
        new Vector2(0,0),
        new Vector2(64,64)
    );
    ent.collider.rigid = true;


    ent.onInteract = ENTITY.Interactions.buildSite;
    ent.getLabel = function(){
        if(ent.blueprint == null || ent.inventory == null){
            return "";
        }

        let needed = ent.blueprint.materialsNeeded(ent.inventory);
        if(needed.length < 1){
            return "Completed!";
        }
        let ret = ent.blueprint.name;
        ret += "(needs " + needed[0].quantity + " " + needed[0].itemName + ")";
        return ret;
    };

    ent.breakable = true;
    ent.requiresBreakableTag = false;
    ent.durability = 12;
    ent.breakableTags = [];
    
    ent.isUpdateNeeded = false;

    ent.name = ENTITY.ENTITIES.Hovel;
    ent.entityName = ENTITY.ENTITIES.Hovel;
    return ent;
};
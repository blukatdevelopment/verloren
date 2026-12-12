/*##############################################################################
# Scenery to be used in the grass biome
##############################################################################*/

// Make the function and entity names match, please
ENTITY.ENTITIES.Bush = "Bush";
ENTITYFACTORY.Bush = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.Bush,
        SPRITES.static.scenery64.bush,
        new Rect(new Vector2(0, 56), new Vector2(64, 8))
    );
    ent.isUpdateNeeded = false;
    return ent;
};

ENTITY.ENTITIES.BerryBush = "BerryBush";
ENTITYFACTORY.BerryBush = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.BerryBush,
        SPRITES.static.scenery64.berryBush,
        new Rect(new Vector2(0, 56), new Vector2(64, 8))
    );
    
    ent.harvestable = true;
    ent.harvested = false;
    ent.harvestItems = [ITEMS.create(ITEMS.Names.RedBerry, 1, null)];
    ent.fullSprite = SPRITES.static.scenery64.berryBush;
    ent.emptySprite = SPRITES.static.scenery64.bush;
    return ent;
};

ENTITY.ENTITIES.BirchTree = "BirchTree";
ENTITYFACTORY.BirchTree = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.BirchTree,
        SPRITES.static.scenery64.tree,
        new Rect(new Vector2(24,56), new Vector2(8,8)) 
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
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.SlimePit,
        SPRITES.static.scenery64.slimepit,
        new Rect(new Vector2(24,24), new Vector2(8,8))
    );
    return ent;
};

ENTITY.ENTITIES.Boulder = "Boulder";
ENTITYFACTORY.Boulder = function(){
    // Configure base entity
    let ent = ENTITY.baseEntity.new2(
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
    let ent = ENTITY.baseEntity.new2(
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
    let ent = ENTITY.baseEntity.new();
    ent.renderer.sprite = SPRITES.static.assets32.GrassBed;
    ent.collider.rect = new Rect(
        new Vector2(0,0),
        new Vector2(32,32)
    );
    ent.onInteract = ENTITY.Interactions.sleep;
    ent.collider.rigid = false;
    ent.name = ENTITY.ENTITIES.GrassBed
    ent.entityName = ENTITY.ENTITIES.GrassBed;
    return ent;
};
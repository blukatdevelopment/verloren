/*##############################################################################
# Scenery to be used in the grass biome
##############################################################################*/

// Make the function and entity names match
ENTITY.ENTITIES.Bush = "Bush";
ENTITYFACTORY.Bush = function(){
    let sprite = SPRITES.static.scenery64.bush;
    let ent = ENTITY.Scenery.new(ENTITY.ENTITIES.Bush, sprite, VECTOR2.new(0,0));
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0, 56),
        VECTOR2.new(64, 8)
    );
    ent.entityName = ENTITY.ENTITIES.Bush;
    return ent;
};

ENTITY.ENTITIES.BerryBush = "BerryBush";
ENTITYFACTORY.BerryBush = function(){
    let items = [
        ITEMS.create(ITEMS.Names.RedBerry, 1, null)
    ];
    let emptySprite = SPRITES.static.scenery64.bush;
    let fullSprite = SPRITES.static.scenery64.berryBush;
    let rigid = true;
    let rect = SHAPES.RECT.new(
        VECTOR2.new(0, 56),
        VECTOR2.new(64, 8)
    );
    let ent = ENTITY.Harvestable.new(ENTITY.ENTITIES.BerryBush, items, emptySprite, fullSprite, rect, rigid);
    ent.entityName = ENTITY.ENTITIES.BerryBush;
    return ent;
};

ENTITY.ENTITIES.BirchTree = "BirchTree";
ENTITYFACTORY.BirchTree = function(){
    let sprite = SPRITES.static.scenery64.tree;
    let lootTable = ITEMS.LootTable.new();
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Apple), 20, 1);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Resin), 1, 5);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Wood), 1, 2);
    let health = 480;
    let ent = ENTITY.Breakable.new(health, lootTable, [STATS.AttackTags.Axe]);
    ent.name = ENTITY.ENTITIES.BirchTree;
    ent.renderer.sprite = sprite;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(24,56),
        VECTOR2.new(8,8)
    );
    ent.entityName = ENTITY.ENTITIES.BirchTree;
    return ent;
};

ENTITY.ENTITIES.SlimePit = "SlimePit";
ENTITYFACTORY.SlimePit = function(){
    let sprite = SPRITES.static.scenery64.slimepit;
    let ent = ENTITY.Scenery.new(ENTITY.ENTITIES.SlimePit, sprite, VECTOR2.new(0,0));
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(24,24),
        VECTOR2.new(8,8)
    );
    ent.entityName = ENTITY.ENTITIES.SlimePit;
    return ent;
};

ENTITY.ENTITIES.Boulder = "Boulder";
ENTITYFACTORY.Boulder = function(){
    let lootTable = ITEMS.LootTable.new();
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Flint), 5, 1);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Flint), 5, 1);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Flint), 5, 1);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Flint), 5, 1);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Rock), 1, 2);
    let health = 480;
    let ent = ENTITY.Breakable.new(health, lootTable, [STATS.AttackTags.Pickaxe]);
    ent.renderer.sprite = SPRITES.static.scenery64.boulder;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0,0),
        VECTOR2.new(64,64)
    );
    ent.name = ENTITY.ENTITIES.Boulder
    ent.entityName = ENTITY.ENTITIES.Boulder;
    return ent;
};

ENTITY.ENTITIES.Grass = "Grass";
ENTITYFACTORY.Grass = function(){
    let lootTable = ITEMS.LootTable.new();
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.MixedSeeds), 5, 1);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Fiber), 2, 1);
    let health = 1;
    let ent = ENTITY.Breakable.new(health, lootTable, [STATS.AttackTags.Slashing]);
    ent.renderer.sprite = SPRITES.static.items.Grass;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0,0),
        VECTOR2.new(16,16)
    );
    ent.collider.rigid = false;
    ent.name = ENTITY.ENTITIES.Grass
    ent.entityName = ENTITY.ENTITIES.Grass;
    return ent;
};

ENTITY.ENTITIES.GrassBed = "GrassBed";
ENTITYFACTORY.GrassBed = function(){
    let ent = ENTITY.Bed.new();
    ent.renderer.sprite = SPRITES.static.assets32.GrassBed;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0,0),
        VECTOR2.new(32,32)
    );
    ent.collider.rigid = false;
    ent.name = ENTITY.ENTITIES.GrassBed
    ent.entityName = ENTITY.ENTITIES.GrassBed;
    return ent;
};
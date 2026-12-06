/*##############################################################################
# Dungeon design entities
##############################################################################*/
ENTITY.ENTITIES.CaveExit = "CaveExit";
ENTITYFACTORY.CaveExit = function(){
    let ent = ENTITY.Door.new("Overworld", false, DIRECTIONS.north);
    ent.entityName = ENTITY.ENTITIES.CaveExit;
    ent.renderer.sprite = SPRITES.static.cave64.caveExit;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0, 48),
        VECTOR2.new(64, 16)
    );
    ent.name = ENTITY.ENTITIES.CaveExit;
    ent.entityName = ENTITY.ENTITIES.CaveExit;
    ent.renderLayer = GRAPHICS.RenderLayers.Top;
    ent.collider.rigid = true;
    return ent;
};

ENTITY.ENTITIES.CaveEntrance = "CaveEntrance";
ENTITYFACTORY.CaveEntrance = function(){
    let sprite = SPRITES.static.scenery64.caveEntrance;
     let ent = ENTITY.Door.new("Cave", true, DIRECTIONS.south);
     ent.renderer.sprite = sprite;
     ent.collider.rect = SHAPES.RECT.new(
         VECTOR2.new(0, 48),
         VECTOR2.new(64, 16)
     );
     ent.name = ENTITY.ENTITIES.CaveEntrance;
     ent.entityName = ENTITY.ENTITIES.CaveEntrance;
     ent.renderLayer = GRAPHICS.RenderLayers.Top;
     ent.collider.rigid = true;
     return ent;
};
ENTITY.ENTITIES.CaveFloor = "CaveFloor";
ENTITYFACTORY.CaveFloor = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.CaveFloor,
        SPRITES.static.cave.Floor,
        SHAPES.RECT.new(VECTOR2.new(0, 0), VECTOR2.new(256, 256))
    );
    ent.renderLayer = GRAPHICS.RenderLayers.Bottom;
    ent.collider.rigid = false;
    return ent;
};

ENTITY.ENTITIES.CaveWallNorth = "CaveWallNorth";
ENTITYFACTORY.CaveWallNorth = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.CaveWallNorth,
        SPRITES.static.cave.NWall,
        SHAPES.RECT.new(VECTOR2.new(0, 0), VECTOR2.new(256, 16))
    );
    return ent;
};

ENTITY.ENTITIES.CaveWallSouth = "CaveWallSouth";
ENTITYFACTORY.CaveWallSouth = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.CaveWallSouth,
        SPRITES.static.cave.SWall,
        SHAPES.RECT.new( VECTOR2.new(0, 240), VECTOR2.new(256, 16))
    );
    return ent;
};

ENTITY.ENTITIES.CaveWallEast = "CaveWallEast";
ENTITYFACTORY.CaveWallEast = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.CaveWallEast,
        SPRITES.static.cave.EWall,
        SHAPES.RECT.new( VECTOR2.new(240, 0), VECTOR2.new(16, 256))
    );
    return ent;
};

ENTITY.ENTITIES.CaveWallWest = "CaveWallWest";
ENTITYFACTORY.CaveWallWest = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.CaveWallWest,
        SPRITES.static.cave.WWall,
        SHAPES.RECT.new( VECTOR2.new(0, 0), VECTOR2.new(16, 256))
    );
    return ent;
};


ENTITY.ENTITIES.RockPile = "RockPile";
ENTITYFACTORY.RockPile = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.RockPile,
        SPRITES.static.cave64.rockPile,
        SHAPES.RECT.new( VECTOR2.new(0, 0), VECTOR2.new(64, 64))
    );
    return ent;
};

ENTITY.ENTITIES.SpiderWeb = "SpiderWeb";
ENTITYFACTORY.SpiderWeb = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.SpiderWeb,
        SPRITES.static.cave64.spiderWeb,
        SHAPES.RECT.new( VECTOR2.new(0, 0), VECTOR2.new(64, 64))
    );
    return ent;
};

ENTITY.ENTITIES.Crystals = "Crystals";
ENTITYFACTORY.Crystals = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.Crystals,
        SPRITES.static.cave64.crystals,
        SHAPES.RECT.new( VECTOR2.new(0, 0), VECTOR2.new(64, 64))
    );
    return ent;
};

ENTITY.ENTITIES.Stalactites = "Stalactites";
ENTITYFACTORY.Stalactites = function(){
    let ent = ENTITY.baseEntity.new2(
        ENTITY.ENTITIES.Stalactites,
        SPRITES.static.cave64.stalactites,
        SHAPES.RECT.new( VECTOR2.new(0, 0), VECTOR2.new(64, 64))
    );
    return ent;
};

ENTITY.ENTITIES.CaveBoulder = "CaveBoulder";
ENTITYFACTORY.CaveBoulder = function(){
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
    ent.renderer.sprite = SPRITES.static.cave64.boulder;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0,0),
        VECTOR2.new(64,64)
    );
    ent.name = ENTITY.ENTITIES.CaveBoulder
    ent.entityName = ENTITY.ENTITIES.CaveBoulder;
    return ent;
};
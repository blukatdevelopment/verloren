ENTITY.ENTITIES.CellBoundaryEast = "CellBoundaryEast";
ENTITYFACTORY.CellBoundaryEast = function(){
    let ent = ENTITY.Door.new("Overworld", false, DIRECTIONS.west);
    ent.renderer.sprite = null;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0, 0),
        VECTOR2.new(16, SETTINGS.DefaultLevelTileSize)
    );
    ent.name = ENTITY.ENTITIES.CellBoundaryEast;
    ent.entityName = ENTITY.ENTITIES.CellBoundaryEast;
    ent.renderLayer = GRAPHICS.RenderLayers.Top;
    ent.collider.rigid = true;
    return ent;
};

ENTITY.ENTITIES.CellBoundaryWest = "CellBoundaryWest";
ENTITYFACTORY.CellBoundaryWest = function(){
    let ent = ENTITY.Door.new("Overworld", false, DIRECTIONS.east);
    ent.renderer.sprite = null;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0, 0),
        VECTOR2.new(16, SETTINGS.DefaultLevelTileSize)
    );
    ent.name = ENTITY.ENTITIES.CellBoundaryWest;
    ent.entityName = ENTITY.ENTITIES.CellBoundaryWest;
    ent.renderLayer = GRAPHICS.RenderLayers.Top;
    ent.collider.rigid = true;
    return ent;
};

ENTITY.ENTITIES.CellBoundaryNorth = "CellBoundaryNorth";
ENTITYFACTORY.CellBoundaryNorth = function(){
    let ent = ENTITY.Door.new("Overworld", false, DIRECTIONS.south);
    ent.renderer.sprite = null;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0, 0),
        VECTOR2.new(SETTINGS.DefaultLevelTileSize, 16)
    );
    ent.name = ENTITY.ENTITIES.CellBoundaryNorth;
    ent.entityName = ENTITY.ENTITIES.CellBoundaryNorth;
    ent.renderLayer = GRAPHICS.RenderLayers.Top;
    ent.collider.rigid = true;
    return ent;
};

ENTITY.ENTITIES.CellBoundarySouth = "CellBoundarySouth";
ENTITYFACTORY.CellBoundarySouth = function(){
    let ent = ENTITY.Door.new("Overworld", false, DIRECTIONS.north);
    ent.renderer.sprite = null;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0, 0),
        VECTOR2.new(SETTINGS.DefaultLevelTileSize, 16)
    );
    ent.name = ENTITY.ENTITIES.CellBoundarySouth;
    ent.entityName = ENTITY.ENTITIES.CellBoundarySouth;
    ent.renderLayer = GRAPHICS.RenderLayers.Top;
    ent.collider.rigid = true;
    return ent;
};
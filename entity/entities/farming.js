/*##############################################################################
# Entities revolving around farming
##############################################################################*/
ENTITY.ENTITIES.Plot = "Plot";
ENTITYFACTORY.Plot = function(){
    let sprite = SPRITES.static.items.Plot;
    let ent = ENTITY.Plot.new();
    ent.entityName = ENTITY.ENTITIES.Plot;
    ent.renderer.sprite = sprite;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0, 0),
        VECTOR2.new(16, 16)
    );
    ent.collider.rigid = false;
    ent.renderLayer = GRAPHICS.RenderLayers.Bottom;

    return ent;
};

ENTITY.ENTITIES.OatCrop = "OatCrop";
ENTITYFACTORY.OatCrop = function(){
    let sprite = SPRITES.static.items.OatCrop;
    let ent = ENTITY.Crop.new();
    ent.entityName = ENTITY.ENTITIES.OatCrop;
    ent.renderer.sprite = sprite;
    ent.collider.rect = SHAPES.RECT.new(
        VECTOR2.new(0, 0),
        VECTOR2.new(16, 16)
    );
    ent.collider.rigid = false;
    ent.growthStages = [
        ENTITY.Crop.GrowthStage.new(0, SPRITES.static.oatcrop["1"], false),
        ENTITY.Crop.GrowthStage.new(1, SPRITES.static.oatcrop["2"], false),
        ENTITY.Crop.GrowthStage.new(2, SPRITES.static.oatcrop["3"], false),
        ENTITY.Crop.GrowthStage.new(3, SPRITES.static.oatcrop["4"], false),
        ENTITY.Crop.GrowthStage.new(4, SPRITES.static.oatcrop["5"], true)
    ];
    let lootTable = ITEMS.LootTable.new();
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Oats), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Oats), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Oats), 1, 2);
    lootTable.addItem(ITEMS.getByName(ITEMS.Names.Oats), 1, 2);
    ent.lootTable = lootTable;
    ent.requiresTool = true;
    ent.tool = "sharp";
    return ent;
};
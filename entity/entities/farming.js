/*##############################################################################
# Entities revolving around farming
##############################################################################*/
ENTITY.ENTITIES.Plot = "Plot";
ENTITYFACTORY.Plot = function(){
    let sprite = SPRITES.static.items.Plot;
    let ent = ENTITY.plot.new();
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
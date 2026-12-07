/*##############################################################################
# Set up level data for grass cells
##############################################################################*/

LEVEL.Generate.GrassyLevel = function(){
    let data = LEVEL.Data.new();
    data.name = "Grassy";
    data.tileMap = LEVEL.Generate.UniformTileMap(SPRITES.static.grassTile.grassTile, SETTINGS.DefaultLevelSize);

    let rect = SHAPES.RECT.new(VECTOR2.new(0,0), VECTOR2.new(SETTINGS.DefaultLevelTileSize, SETTINGS.DefaultLevelTileSize));
    rect.position.x = 0;
    rect.position.y = 0;
    data.playerPosition = VECTOR2.new(500, 500);
    let size = SETTINGS.DefaultLevelTileSize;
    data.levelRect = SHAPES.RECT.new(VECTOR2.new(0,0), VECTOR2.new(size, size));
    return data;
};
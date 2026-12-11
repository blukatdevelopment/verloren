/*##############################################################################
# Set up level data for grass cells
##############################################################################*/

LEVEL.Generate.GrassyLevel = function(){
    let data = LEVEL.Data.new();
    data.name = "Grassy";
    data.backgroundColor = GRAPHICS.Colors.Grass;

    let rect = SHAPES.RECT.new(new Vector2(0,0), new Vector2(SETTINGS.DefaultLevelTileSize, SETTINGS.DefaultLevelTileSize));
    rect.position.x = 0;
    rect.position.y = 0;
    data.playerPosition = new Vector2(500, 500);
    let size = SETTINGS.DefaultLevelTileSize;
    data.levelRect = SHAPES.RECT.new(new Vector2(0,0), new Vector2(size, size));
    return data;
};
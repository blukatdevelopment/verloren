/*##############################################################################
# Used to render a single cell for debugging
##############################################################################*/

LEVEL.Generate.DebugLevel = function(){
    let data = LEVEL.Data.new();
    data.name = "Debug Exterior Level";
    data.backgroundColor = GRAPHICS.Colors.Grass;
    let rect = SHAPES.RECT.new(new Vector2(0,0), new Vector2(SETTINGS.DefaultLevelTileSize, SETTINGS.DefaultLevelTileSize));
    rect.position.x = 0;
    rect.position.y = 0;
    data.coords = new Vector2(0,0);
    data.playerPosition = new Vector2(500, 500);
    data.levelRect = SHAPES.RECT.new(new Vector2(0,0), new Vector2(1024, 1024));
    LEVEL.Generate.Cell.Debug(data, rect);
    return data;
};
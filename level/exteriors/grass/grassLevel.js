/*##############################################################################
# Grassy region which experiences all four seasons
##############################################################################*/

LEVEL.Generate.GrassyLevel = function(){
    let data = LEVEL.Data.new();
    data.name = "Grassy";
    data.tileMap = LEVEL.Generate.UniformTileMap(SPRITES.static.grassTile.grassTile, SETTINGS.DefaultLevelSize);

    let rect = SHAPES.RECT.new(VECTOR2.new(0,0), VECTOR2.new(SETTINGS.DefaultLevelTileSize, SETTINGS.DefaultLevelTileSize));
    rect.position.x = 0;
    rect.position.y = 0;
    data.playerPosition = VECTOR2.new(500, 500);
    let size = SETTINGS.DefaultLevelTileSize * SETTINGS.DefaultLevelSize;
    data.levelRect = SHAPES.RECT.new(VECTOR2.new(0,0), VECTOR2.new(size, size));
    let cellGens = [
        LEVEL.Generate.Cell.Brushy,
        LEVEL.Generate.Cell.GrassyCave,
        LEVEL.Generate.Cell.Grassy,
        LEVEL.Generate.Cell.HeavyWoods,
        LEVEL.Generate.Cell.LightWoods,
        LEVEL.Generate.Cell.RockyGrass
    ];
    console.log("Start generating cells " + SETTINGS.DefaultLevelSize);
    for(let i = 0; i < SETTINGS.DefaultLevelSize; i++){
        for(let j = 0; j < SETTINGS.DefaultLevelSize; j++){
            console.log("Started generating one cell " + i + ", " + j);
            let minX = i * SETTINGS.DefaultLevelTileSize;
            let minY = j * SETTINGS.DefaultLevelTileSize;
            let rect = SHAPES.RECT.new(
                VECTOR2.new(minX, minY), 
                VECTOR2.new(SETTINGS.DefaultLevelTileSize, SETTINGS.DefaultLevelTileSize)
            );
            let generator = RANDOM.choice(cellGens);
            generator(data, rect);
        }
    }
    return data;
};
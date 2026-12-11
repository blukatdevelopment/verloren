
/*##############################################################################
# Babby's first dungeon
##############################################################################*/
LEVEL.Static.Cave = function(){
    let data = LEVEL.Data.new();
    data.name = "A cave!"
    data.exterior = false;
    data.darkness = 100;
    data.playerPosition = new Vector2(2352, 8928);
    let size = SETTINGS.DefaultLevelTileSize * 9;
    data.levelRect = SHAPES.RECT.new(
        new Vector2(0,0),
        new Vector2(size, size)
    );
    
    let caveExit = ENTITYFACTORY.Load(ENTITY.Data.new("CaveExit", new Vector2(2336,8960)));
    data.entranceDoor = caveExit;
    data.entities.push(caveExit);

    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(2240,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(2240,8768))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(2496,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(2752,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(2752,8256))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(2752,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallNorth", new Vector2(2240,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallNorth", new Vector2(2496,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallNorth", new Vector2(2752,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallWest", new Vector2(2752,8240))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallWest", new Vector2(2240,8768))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallSouth", new Vector2(2240,8768))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallSouth", new Vector2(2496,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallSouth", new Vector2(2752,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallEast", new Vector2(2240,8752))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallEast", new Vector2(2752,8496))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallEast", new Vector2(2752,8240))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallEast", new Vector2(2752,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Slime", new Vector2(2752,8048))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Slime", new Vector2(2800,8160))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Slime", new Vector2(2912,8192))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Slime", new Vector2(2944,8112))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Slime", new Vector2(2864,8112))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Slime", new Vector2(2832,8032))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(1984,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(1984,8256))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(1984,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(2240,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveFloor", new Vector2(2496,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallWest", new Vector2(2752,8272))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallSouth", new Vector2(2512,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallSouth", new Vector2(2224,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallSouth", new Vector2(2352,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallEast", new Vector2(1984,8272))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallEast", new Vector2(1984,8240))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallWest", new Vector2(1984,8256))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallWest", new Vector2(1984,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallWest", new Vector2(1984,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallSouth", new Vector2(2000,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallNorth", new Vector2(2000,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallNorth", new Vector2(2256,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveWallNorth", new Vector2(2512,8000))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("SlimePit", new Vector2(2880,8048))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockPile", new Vector2(2000,8704))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockPile", new Vector2(2256,8784))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("SpiderWeb", new Vector2(2480,8528))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Stalactites", new Vector2(2528,8528))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Stalactites", new Vector2(2272,8912))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Stalactites", new Vector2(2192,8576))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Stalactites", new Vector2(2064,8400))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Stalactites", new Vector2(2128,8240))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Stalactites", new Vector2(2048,8096))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Stalactites", new Vector2(2208,8032))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveBoulder", new Vector2(2736,8656))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveBoulder", new Vector2(2864,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("CaveBoulder", new Vector2(2928,8640))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Crystals", new Vector2(2848,8592))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("Stalactites", new Vector2(2848,8688))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintAxeStack", new Vector2(2832,8160))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2240,8592))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2384,8592))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2464,8688))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2592,8688))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2672,8592))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2752,8576))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2832,8656))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2928,8592))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2864,8448))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2416,8864))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2320,8832))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2272,8896))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2272,8704))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2096,8672))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2032,8512))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2064,8320))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2192,8192))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2080,8080))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2416,8080))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2512,8160))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2624,8112))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("RockStack", new Vector2(2736,8176))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2736,8624))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2624,8672))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2400,8624))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2304,8880))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2336,8752))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2144,8624))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2064,8480))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2112,8304))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2160,8128))));
    data.entities.push(ENTITYFACTORY.Load(ENTITY.Data.new("FlintStack", new Vector2(2384,8080))));
    return data;
};
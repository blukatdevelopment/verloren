/*##############################################################################
# Contains the levels and player data for a single playthrough
##############################################################################*/


SESSION.Session = {};
SESSION.Session.new = function(){
    let s = {
        cells: {},
        playerData: {},
        nextLevelId: 0,
        activeLevel: null,
        nextDoorId: 0,
        doors: {},
        time: null,
        overworld: null,
    };
    s.getOverworldCell = function(coords){
        if(coords == null || s.overworld == null){
            return null;
        }
        return s.overworld.getCellByCoords(coords);
    };
    s.addOverworldCell = function(cell){
        if(s.overworld == null){
            return;
        }
        if(cell.coords == null){
            return;
        }
        cell.levelId = s.nextLevelId;
        s.nextLevelId++;
        cell.name += "" + cell.levelId;
        s.overworld.setCellByCoords(cell.coords, cell);
    };
    s.addCell = function(ext){
        let id = s.nextLevelId;
        s.nextLevelId++;
        s.cells[id] = ext;
        ext.levelId = id;
        return id;
    };
    s.getCell = function(levelId){
        if(s.cells[levelId]){
            return s.cells[levelId];
        }
        if(s.overworld){
            for(let cell of s.overworld.cells){
                if(cell && cell.levelId == levelId){
                    return cell;
                }
            }
        }
        console.log("Could not find level" + levelId);
        return null;
    };
    s.linkDoors = function(){
        // Link doors, adding attached cells
        for(let coords of s.overworld.getCoordsList()){
            let cell = s.getOverworldCell(coords);
            for(let door of cell.getDoors()){
                s.linkDoorToCell(door, cell);
            }
        }
    };
    s.linkDoorToCell = function(door, cell){
        door.levelId = cell.levelId;
        door.doorId = s.nextDoorId;
        s.nextDoorId++;
        let destId = s.addCell(LEVEL.Static[door.destinationName]());
        let dest = s.getCell(destId);
        door.destinationLevelId = destId;
        for(let destDoor of dest.getDoors()){
            destDoor.levelid = destId;
            destDoor.doorId = s.nextDoorId;
            s.doors[destDoor.doorId] = destDoor;
            s.nextDoorId++;
            if(!destDoor.interiorFacing){
                destDoor.destinationDoorId = door.doorId;
                destDoor.destinationLevelId = door.levelId;
            }
        }
        if(dest.entranceDoor){
            door.destinationDoorId = dest.entranceDoor.doorId;
        }
        else{
            console.log("Level " + dest.name + " has no entrance door.");
        }
        
        s.doors[door.doorId] = door;
    };
    s.connectAdjacentCells = function(cell){
        let adjacencies = s.getCellAdjacencies(cell);
        let adj = null;
        adj = adjacencies[DIRECTIONS.north];
        if(adj && adj.southDoors.length > 0 && cell.northDoors.length > 0){
            for(let i = 0; i<adj.southDoors.length; i++){
                let doorA = adj.southDoors[i];
                let doorB = cell.northDoors[i];
                doorA.destinationDoorId = doorB.doorId;
                doorA.destinationLevelId = doorB.levelId;
                doorB.destinationDoorId = doorA.doorId;
                doorB.destinationLevelId = doorA.levelId;
            }
        }
        adj = adjacencies[DIRECTIONS.south];
        if(adj && adj.northDoors.length > 0 && cell.southDoors.length > 0){
            for(let i = 0; i<adj.southDoors.length; i++){
                let doorA = adj.northDoors[i];
                let doorB = cell.southDoors[i];
                doorA.destinationDoorId = doorB.doorId;
                doorA.destinationLevelId = doorB.levelId;
                doorB.destinationDoorId = doorA.doorId;
                doorB.destinationLevelId = doorA.levelId;
            }
        }
        adj = adjacencies[DIRECTIONS.east];
        if(adj && adj.westDoors.length > 0 && cell.eastDoors.length > 0){
            for(let i = 0; i<adj.westDoors.length; i++){
                let doorA = adj.westDoors[i];
                let doorB = cell.eastDoors[i];
                doorA.destinationDoorId = doorB.doorId;
                doorA.destinationLevelId = doorB.levelId;
                doorB.destinationDoorId = doorA.doorId;
                doorB.destinationLevelId = doorA.levelId;
            }
        }
        adj = adjacencies[DIRECTIONS.west];
        if(adj && adj.eastDoors.length > 0 && cell.westDoors.length > 0){
            for(let i = 0; i<adj.westDoors.length; i++){
                let doorA = adj.eastDoors[i];
                let doorB = cell.westDoors[i];
                doorA.destinationDoorId = doorB.doorId;
                doorA.destinationLevelId = doorB.levelId;
                doorB.destinationDoorId = doorA.doorId;
                doorB.destinationLevelId = doorA.levelId;
            }
        }
    };
    s.getNextDoorId = function(){
        let ret = s.nextDoorId;
        s.nextDoorId++;
        return ret;
    }
    s.addAdjacencyDoors = function(cell){
        let adjacencies = s.getCellAdjacencies(cell);
        let boundary = null;
        if(adjacencies[DIRECTIONS.north]){
            LEVEL.Generate.Cell.placeNorthDoors(cell);
            for(let door of cell.northDoors){
                door.levelId = cell.levelId;
                door.doorId = s.getNextDoorId();
                s.doors[door.doorId] = door;
            }
            
        }
        if(adjacencies[DIRECTIONS.south]){
            LEVEL.Generate.Cell.placeSouthDoors(cell);
            for(let door of cell.southDoors){
                door.levelId = cell.levelId;
                door.doorId = s.getNextDoorId();
                s.doors[door.doorId] = door;
            }
        }
        if(adjacencies[DIRECTIONS.east]){
            LEVEL.Generate.Cell.placeEastDoors(cell);
            for(let door of cell.eastDoors){
                door.levelId = cell.levelId;
                door.doorId = s.getNextDoorId();
                s.doors[door.doorId] = door;
            }
        }
        if(adjacencies[DIRECTIONS.west]){
            LEVEL.Generate.Cell.placeWestDoors(cell);
            for(let door of cell.westDoors){
                door.levelId = cell.levelId;
                door.doorId = s.getNextDoorId();
                s.doors[door.doorId] = door;
            }
        }
    };
    s.getCellAdjacencies = function(cell){
        let adjacencies = {};
        let x = cell.coords.x;
        let y = cell.coords.y;
        // North
        let adj = s.getOverworldCell(new Vector2(x, y-1));
        if(adj){
            adjacencies[DIRECTIONS.north] = adj;
        }
        adj = s.getOverworldCell(new Vector2(x, y+1));
        if(adj){
            adjacencies[DIRECTIONS.south] = adj;
        }
        adj = s.getOverworldCell(new Vector2(x+1, y));
        if(adj){
            adjacencies[DIRECTIONS.east] = adj;
        }
        adj = s.getOverworldCell(new Vector2(x-1, y));
        if(adj){
            adjacencies[DIRECTIONS.west] = adj;
        }
        return adjacencies;
    };
    s.saveActiveLevel = function(){
        let renderer = SCENE.getLevelRenderer();
        if(renderer == null){
            console.log("Session.saveActiveLevel(): Level renderer is null in active scene!");
            return;
        }
        if(renderer.data.exterior){
            let coords = renderer.data.coords;
            s.overworld.setCellByCoords(coords, renderer.getData());
        }
        else{
            s.cells[s.activeLevel] = renderer.getData();
        }
    };
    s.enterLevel = function(levelId, doorId){
        s.saveActiveLevel();
        let renderer = SCENE.getLevelRenderer();
        let level = s.getCell(levelId);
        s.activeLevel = level;
        renderer.loadData(level);
        let door = s.doors[doorId];
        if(door){
           let player = SCENE.getPlayerOne();
           renderer.placeEntityNear(door.getExitPosition(), player);
           level.playerPosition = player.position;        
        }
        else{
            console.log("Door not found: " + doorId);
        }
        renderer.clearData();
        SCENE.setActiveScene(SCENE.SCENES.LoadLevel());

    };
    s.update = function(){
        if(s.time){
            s.time.update();
        }
    };

    return s;
};
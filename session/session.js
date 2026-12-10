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
        for(let key of Object.keys(s.cells)){
            let cell = s.cells[key];
            for(let door of cell.getDoors()){
                s.linkDoor(door, cell);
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
        //console.log("Connecting door " + door.doorId + " to "  + dest.getDoors().length + " doors");
        //console.log(dest.getDoors());
        for(let destDoor of dest.getDoors()){
            destDoor.levelid = destId;
            destDoor.doorId = s.nextDoorId;
            s.doors[destDoor.doorId] = destDoor;
            s.nextDoorId++;
            if(!destDoor.interiorFacing){
                destDoor.destinationDoorId = door.doorId;
                destDoor.destinationLevelId = door.levelId;
                //console.log("Door " + door.doorId + " linked to " + destDoor.doorId);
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
        console.log("Connecting adjacencies for cell " + cell.levelId);
        let adjacencies = s.getCellAdjacencies(cell);
        let adj = null;

        adj = adjacencies[DIRECTIONS.north];
        if(adj && adj.southDoor && cell.northDoor){
            cell.northDoor.destinationDoorId = adj.southDoor.doorId;
            cell.northDoor.destinationLevelId = adj.southDoor.levelId;
            adj.southDoor.destinationDoorId = cell.northDoor.doorId;
            adj.southDoor.destinationLevelId = cell.northDoor.levelId;
        }
        adj = adjacencies[DIRECTIONS.south];
        if(adj && adj.northDoor && cell.southDoor){
            cell.southDoor.destinationDoorId = adj.northDoor.doorId;
            cell.southDoor.destinationLevelId = adj.northDoor.levelId;
            adj.northDoor.destinationDoorId = cell.southDoor.doorId;
            adj.northDoor.destinationLevelId = cell.southDoor.levelId;
        }
        adj = adjacencies[DIRECTIONS.east];
        if(adj && adj.westDoor && cell.eastDoor){
            cell.eastDoor.destinationDoorId = adj.westDoor.doorId;
            cell.eastDoor.destinationLevelId = adj.westDoor.levelId;
            adj.westDoor.destinationDoorId = cell.eastDoor.doorId;
            adj.westDoor.destinationLevelId = cell.eastDoor.levelId;
        }
        adj = adjacencies[DIRECTIONS.west];
        if(adj && adj.westDoor && cell.eastDoor){
            cell.westDoor.destinationDoorId = adj.eastDoor.doorId;
            cell.westDoor.destinationLevelId = adj.eastDoor.levelId;
            adj.eastDoor.destinationDoorId = cell.westDoor.doorId;
            adj.eastDoor.destinationLevelId = cell.westDoor.levelId;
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
        console.log("Placing doors for cell " + cell.levelId);
        if(adjacencies[DIRECTIONS.north]){
            LEVEL.Generate.Cell.placeNorthDoor(cell);
            cell.northDoor.levelId = cell.levelId;
            cell.northDoor.doorId = s.getNextDoorId();
            s.doors[cell.northDoor.doorId] = cell.northDoor;
        }
        if(adjacencies[DIRECTIONS.south]){
            LEVEL.Generate.Cell.placeSouthDoor(cell);
            cell.southDoor.levelId = cell.levelId;
            cell.southDoor.doorId = s.getNextDoorId();
            s.doors[cell.southDoor.doorId] = cell.southDoor;
        }
        if(adjacencies[DIRECTIONS.east]){
            LEVEL.Generate.Cell.placeEastDoor(cell);
            cell.eastDoor.levelId = cell.levelId;
            cell.eastDoor.doorId = s.getNextDoorId();
            s.doors[cell.eastDoor.doorId] = cell.eastDoor;
        }
        if(adjacencies[DIRECTIONS.west]){
            LEVEL.Generate.Cell.placeWestDoor(cell);
            cell.westDoor.levelId = cell.levelId;
            cell.westDoor.doorId = s.getNextDoorId();
            s.doors[cell.westDoor.doorId] = cell.westDoor;
        }
    };
    s.getCellAdjacencies = function(cell){
        let adjacencies = {};
        let x = cell.coords.x;
        let y = cell.coords.y;
        // North
        let adj = s.getOverworldCell(VECTOR2.new(x, y-1));
        if(adj){
            adjacencies[DIRECTIONS.north] = adj;
        }
        adj = s.getOverworldCell(VECTOR2.new(x, y+1));
        if(adj){
            adjacencies[DIRECTIONS.south] = adj;
        }
        adj = s.getOverworldCell(VECTOR2.new(x+1, y));
        if(adj){
            adjacencies[DIRECTIONS.east] = adj;
        }
        adj = s.getOverworldCell(VECTOR2.new(x-1, y));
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
            s.cells[s.activeLevel] = renderer.getData();
        }
        else{
            s.cells[s.activeLevel] = renderer.getData();
        }
    };
    s.enterLevel = function(levelId, doorId){
        s.saveActiveLevel();
        let renderer = SCENE.getLevelRenderer();
        s.activeLevel = levelId;
        let level = s.getCell(levelId);
        renderer.loadData(level);
        let door = s.doors[doorId];
        if(door){
           let player = SCENE.getPlayerOne();
           player.position = door.getExitPosition();
           GRAPHICS.centerCamera(player.getColRect().center());
        }
        else{
            console.log("Door not found: " + doorId);
        }
    };
    s.update = function(){
        if(s.time){
            s.time.update();
        }
    };

    return s;
};
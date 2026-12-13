/*##############################################################################
# Break up world generation into a step-wise process which can
# be advanced each frame
##############################################################################*/
WORLD.Builder = {};

WORLD.Builder.Processes = {};
WORLD.Builder.Processes.NotStarted = "Not started";
WORLD.Builder.Processes.WorldGrid = "Generating world grid";
WORLD.Builder.Processes.Cells = "Generating cells";
WORLD.Builder.Processes.Finish = "Finishing up world";
WORLD.Builder.Processes.Finished = "Finished!";

WORLD.Builder.new = function(){
	let b = {
		session: SESSION.Session.new(),
		progress: 0,
		process: WORLD.Builder.Processes.NotStarted,
		task: WORLD.Builder.Processes.NotStarted,
		terrainGrid: null
	};
	b.isDone = false;
	b.grid = WORLD.Builder.WorldGrid(b);
	b.cells = WORLD.Builder.Cells(b);
	b.finish = WORLD.Builder.Finish(b);
	b.buildStep = function(){
		switch(b.process){
			case WORLD.Builder.Processes.NotStarted:
				b.process = WORLD.Builder.Processes.WorldGrid;
			break;
			case WORLD.Builder.Processes.WorldGrid:
				b.grid.buildStep();
			break;
			case WORLD.Builder.Processes.Cells:
				b.cells.buildStep();
			break;
			case WORLD.Builder.Processes.Finish:
				b.finish.buildStep();
			break;
			case WORLD.Builder.Processes.Finished:
				b.isDone = true;
				break;
		}
	};
	b.loadingLabel = function(){
		return b.task + ": " + b.progress + "%";
	};
	return b;
};

WORLD.Builder.WorldGrid = function(parent){
	let wg = {
		parent: parent,
		session: parent.session
	};
	wg.buildStep = function(){
		let worldSize = SETTINGS.overworldSize;
		let cellSize = SETTINGS.overworldCellSize;
		let grid = UTILITY.Grid.new(worldSize, cellSize);
		let terrain = WORLD.Terrain.new();
		for(let i = 0; i < grid.cells.length; i++){
			grid.cells[i] = terrain;
		}
		wg.parent.terrainGrid = grid;
		wg.parent.process = WORLD.Builder.Processes.Cells;
		wg.parent.session.overworld = UTILITY.Grid.new(worldSize, cellSize);
	};
	return wg;
};


WORLD.Builder.Cells = function(parent){
	let ec = {
		parent: parent,
		session: parent.session,
		i: 0,
		worldSize: 0,
		coordsList: [],
		doors: [],
		exterior: null
	};
	ec.isSetup = false;
	ec.buildStep = function(){
		if(!ec.isSetup){
			ec.setup();
			return;
		}
		if(ec.i < ec.worldSize){
			if(ec.doors.length > 0){
				ec.generateInterior();
			}
			else{
				ec.generateExterior();
			}
		}
		else{
			ec.session.activeLevel = ec.session.getOverworldCell(new Vector2(0,0));
		    ec.parent.process = WORLD.Builder.Processes.Finish;	
		}
	};
	ec.generateInterior = function(){
		let door = ec.doors.shift();
		ec.session.linkDoorToCell(door, ec.exterior);
	};
	ec.generateExterior = function(){
		ec.i++;
		let coords = ec.coordsList.shift();
		let terrain = ec.parent.terrainGrid.getCellByCoords(coords);
		let generator = ec.getGenByTerrain(terrain);
		ec.exterior = generator();
		ec.exterior.terrain = terrain;
		ec.exterior.coords = coords;
		ec.session.addOverworldCell(ec.exterior);
		ec.doors = ec.exterior.getDoors();
		ec.parent.task = "Generating overworld cells."
		ec.parent.progress = Math.trunc(ec.i/ec.worldSize * 100);
	};
	ec.getGenByTerrain = function(terrain){
		if(terrain.biome == WORLD.Terrain.Biomes.Grass){
			return LEVEL.Generate.Cell.HeavyWoods;
			return RANDOM.choice([
		        LEVEL.Generate.Cell.Brushy,
		        LEVEL.Generate.Cell.GrassyCave,
		        LEVEL.Generate.Cell.Grassy,
		        LEVEL.Generate.Cell.HeavyWoods,
		        LEVEL.Generate.Cell.LightWoods,
		        LEVEL.Generate.Cell.RockyGrass
	    	]);
		}
		return null;
	};
	ec.setup = function(){
		ec.coordsList = ec.parent.terrainGrid.getCoordsList();
		ec.worldSize = ec.coordsList.length;
		ec.parent.worldSize = ec.worldSize;
		console.log("Generating an overworld with " + ec.worldSize + " cells.");
		ec.i = 0;
		ec.isSetup = true;
	};
	return ec;
};

WORLD.Builder.Finish = function(parent){
	let ic = {
		parent: parent,
		session: parent.session,
		coordsList: null,
		isSetup: false,
		adjacencyDoorsAdded: false,
		cellsConnected: false
	};
	ic.buildStep = function(){
		if(ic.isSetup == false){
			ic.setup();
			return;
		}
		if(!ic.adjacencyDoorsAdded){
			ic.parent.task = "Adding overworld cell edges.";
			ic.parent.progress = Math.trunc((ic.parent.worldSize-ic.coordsList.length)/ic.parent.worldSize * 100);
			// Work in batches, because this is light work
			let batchSize = 100;
			for(let i = 0; i < batchSize; i++){
				if(ic.coordsList.length > 0){
					let coords = ic.coordsList.shift();
					let ext = ic.session.getOverworldCell(coords);
					ic.session.addAdjacencyDoors(ext);
					return;
				}
			}
			if(ic.coordsList.length == 0){
				ic.adjacencyDoorsAdded = true;
				ic.coordsList = ic.session.overworld.getCoordsList();
				return;
			}
		}

		if(!ic.cellsConnected){
			ic.parent.task = "Connecting overworld cells.";
			ic.parent.progress = Math.trunc((ic.parent.worldSize-ic.coordsList.length)/ic.parent.worldSize * 100);
			let batchSize = 100;
			for(let i = 0; i < batchSize; i++){
				if(ic.coordsList.length > 0){
					let coords = ic.coordsList.shift();
					let ext = ic.session.getOverworldCell(coords);
					ic.session.connectAdjacentCells(ext);
					return;
				}
			}
			if(ic.coordsList.length == 0){
				ic.cellsConnected = true;
				return;
			}
		}
		ic.session.playerData.player = ACTORFACTORY.PlayerOne();
	    ic.session.time = TIME.TimeController.new();
	    ic.session.time.time.hours = 6;
	    SESSION.INSTANCE = ic.session;
		ic.parent.process = WORLD.Builder.Processes.Finished;
	};
	ic.connectAdjacencies = function(coords){
		let ext = ic.session.getOverworldCell(coords);
		s.session.connectAdjacentCells(ext)
	}
	ic.setup = function(){
		ic.isSetup = true;
		ic.coordsList = ic.session.overworld.getCoordsList();
	};
	return ic;
};
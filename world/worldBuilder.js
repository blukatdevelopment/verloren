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
		return b.process + ": " + b.progress + "%";
	};
	return b;
};

WORLD.Builder.WorldGrid = function(parent){
	let wg = {
		parent: parent,
		session: parent.session
	};
	wg.buildStep = function(){
		let grid = UTILITY.Grid.new(5, 1024);
		let terrain = WORLD.Terrain.new();
		for(let i = 0; i < grid.cells.length; i++){
			grid.cells[i] = terrain;
		}
		wg.parent.terrainGrid = grid;
		wg.parent.process = WORLD.Builder.Processes.Cells;
	};
	return wg;
};


WORLD.Builder.Cells = function(parent){
	let ec = {
		parent: parent,
		session: parent.session,
		i: 0,
		worldSize: 0,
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
			ec.session.activeLevel = ec.session.cells[0];
		    ec.parent.process = WORLD.Builder.Processes.Finish;	
		}
	};
	ec.generateInterior = function(){
		let door = ec.doors.shift();
		ec.session.linkDoor(door, ec.exterior);
	};
	ec.generateExterior = function(){
		ec.i++;
		let gens = [
	        LEVEL.Generate.Cell.Brushy,
	        LEVEL.Generate.Cell.GrassyCave,
	        LEVEL.Generate.Cell.Grassy,
	        LEVEL.Generate.Cell.HeavyWoods,
	        LEVEL.Generate.Cell.LightWoods,
	        LEVEL.Generate.Cell.RockyGrass
	    ];
		let generator = RANDOM.choice(gens);
		ec.exterior = generator();
		ec.session.addCell(ec.exterior);
		ec.doors = ec.exterior.getDoors();
		ec.parent.progress = Math.trunc(ec.i/ec.worldSize * 100);
	};
	ec.setup = function(){
		ec.worldSize = 81;
		ec.i = 0;
		ec.isSetup = true;
	};
	return ec;
};

WORLD.Builder.Finish = function(parent){
	let ic = {
		parent: parent,
		session: parent.session
	};
	ic.buildStep = function(){
		ic.session.playerData.player = ACTORFACTORY.PlayerOne();
	    ic.session.time = TIME.TimeController.new();
	    ic.session.time.time.hours = 6;
	    SESSION.INSTANCE = ic.session;
		ic.parent.process = WORLD.Builder.Processes.Finished;
	};
	return ic;
};
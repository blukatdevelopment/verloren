/*##############################################################################
# Break up world generation into a step-wise process which can
# be advanced each frame
##############################################################################*/
WORLD.Builder = {};

WORLD.Builder.Processes = {};
WORLD.Builder.Processes.NotStarted = "Not started";
WORLD.Builder.Processes.WorldGrid = "Generating world grid";
WORLD.Builder.Processes.Exteriors = "Generating exterior cells";
WORLD.Builder.Processes.Interiors = "Generating interior cells";
WORLD.Builder.Processes.Finished = "Finished!";

WORLD.Builder.new = function(){
	let b = {
		session: SESSION.Session.new(),
		progress: 0,
		process: WORLD.Builder.Processes.NotStarted
	};
	b.isDone = false;
	b.grid = WORLD.Builder.WorldGrid(b);
	b.exteriors = WORLD.Builder.ExteriorCells(b);
	b.interiors = WORLD.Builder.InteriorCells(b);
	b.buildStep = function(){
		switch(b.process){
			case WORLD.Builder.Processes.NotStarted:
				b.process = WORLD.Builder.Processes.WorldGrid;
			break;
			case WORLD.Builder.Processes.WorldGrid:
				b.grid.buildStep();
			break;
			case WORLD.Builder.Processes.Exteriors:
				b.exteriors.buildStep();
			break;
			case WORLD.Builder.Processes.Interiors:
				b.interiors.buildStep();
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
		wg.parent.process = WORLD.Builder.Processes.Exteriors;
	};
	return wg;
};

WORLD.Builder.ExteriorCells = function(parent){
	let ec = {
		parent: parent,
		session: parent.session,
		i: 0,
		worldSize: 0
	};
	ec.isSetup = false;
	ec.buildStep = function(){
		if(!ec.isSetup){
			ec.setup();
			return;
		}
		if(ec.i < ec.worldSize){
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
			ec.session.addExterior(generator());
			ec.parent.progress = Math.trunc(ec.i/ec.worldSize * 100);
		}
		else{
			ec.session.activeLevel = ec.session.exteriors[0];
		    ec.parent.process = WORLD.Builder.Processes.Interiors;	
		}
	};
	ec.setup = function(){
		ec.worldSize = 81;
		ec.i = 0;
		ec.isSetup = true;
	};
	return ec;
};

WORLD.Builder.InteriorCells = function(parent){
	let ic = {
		parent: parent,
		session: parent.session,
		size: 0,
		doors: [],
		exterior: null
	};
	ic.isSetup = false;
	ic.buildStep = function(){
		if(!ic.isSetup){
			ic.setup();
			return;
		}
		if(ic.i < ic.size){
			if(ic.doors.length > 0){
				let door = ic.doors.shift();
				ic.session.linkExteriorDoor(door, ic.exterior);
				return;
			}
			else{
				ic.exterior = ic.session.exteriors[ic.i];
				ic.doors = ic.exterior.getDoors();
				ic.i++;
				ic.parent.progress = Math.trunc(ic.i/ic.size * 100);
			}
		}
		else{
			ic.session.playerData.player = ACTORFACTORY.PlayerOne();
		    ic.session.time = TIME.TimeController.new();
		    ic.session.time.time.hours = 6;
		    SESSION.INSTANCE = ic.session;
			ic.parent.process = WORLD.Builder.Processes.Finished;	
		}
	};
	ic.setup = function(){
		ic.i = 0;
		ic.size = Object.keys(ic.session.exteriors).length;
		ic.isSetup = true;
	}
	return ic;
};
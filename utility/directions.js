// Assumes A 2.5 dimensional world
DIRECTIONS = {};
DIRECTIONS.none = -1;
DIRECTIONS.north = 0;
DIRECTIONS.south = 1;
DIRECTIONS.west = 2;
DIRECTIONS.east = 3;
DIRECTIONS.up = 4;
DIRECTIONS.down = 5;

DIRECTIONS.randomCardinal = function(){
	return RANDOM.choice([
		DIRECTIONS.north,
		DIRECTIONS.south,
		DIRECTIONS.west,
		DIRECTIONS.east
	]);
}

DIRECTIONS.opposite = function(direction){
	if(direction == DIRECTIONS.north){
		return DIRECTIONS.south;
	}
	if(direction == DIRECTIONS.south){
		return DIRECTIONS.north;
	}
	if(direction == DIRECTIONS.east){
		return DIRECTIONS.west;
	}
	if(direction == DIRECTIONS.west){
		return DIRECTIONS.east;
	}
	if(direction == DIRECTIONS.up){
		return DIRECTIONS.down;
	}
	if(direction == DIRECTIONS.down){
		return DIRECTIONS.up;
	}
	return DIRECTIONS.none;
};
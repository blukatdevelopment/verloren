/*##############################################################################
# Contains helper methods and level data for generating one cell on the overworld
##############################################################################*/
WORLD.Terrain.Feature.Generator = function(_data){
	let gen = {
		data: _data,
		features: [],
		featureCellSize: 256,
		featureGrid: null,
		generateInit: false,
		featuresToGenerate: [],
		featureToGenerate: null,
		finishedGenerating: false
	};
	gen.init = function(){
		let size = Math.trunc(gen.data.levelRect.size.x / gen.featureCellSize);
		gen.featureGrid = UTILITY.Grid.new(size, gen.featureCellSize);
		console.log("Size: " + size + " featureCellSize " + gen.featureCellSize);
	};
	gen.populateFeatures = function(){
		// Fill empty feature cells with grass
		let grass = WORLD.Terrain.Feature.grass(gen, gen.getEmptyCells());
		gen.addFeature(grass);
	};
	gen.getEmptyCells = function(){
		return gen.featureGrid.getEmptyCoordsList();
	}
	gen.getEmptyCell = function(){
		return RANDOM.choice(gen.featureGrid.getEmptyCoordsList());
	};
	gen.addFeature = function(feature){
		gen.features.push(feature);
		for(let coords of feature.footprint){
			gen.featureGrid.setCellByCoords(coords, feature);
		}
	};
	gen.placeEntity = function(entity){
		gen.data.entities.push(entity);
	};
	gen.generateStep = function(){

		if(gen.finishedGenerating){
			return true;
		}

		if(!gen.generateInit){
			for(let feature of gen.features){
				gen.featuresToGenerate.push(feature);
			}
			gen.generateInit = true;
			gen.featureToGenerate = gen.featuresToGenerate.shift();
		}
		if(gen.featureToGenerate.doneGenerating){
			if(gen.featuresToGenerate.length > 0){
				gen.featureToGenerate = gen.featuresToGenerate.shift();	
			}
			else{
				gen.finishedGenerating = true;
				return true;
			}

		}
		gen.featureToGenerate.generateStep();
		return false;
	};
	gen.populateLevelData = function(){
		for(let feature of gen.features){
			feature.generate(gen);
		}
	};
	gen.randomPos = function(rect){
		let minX = rect.position.x;
        let minY = rect.position.y;
        let maxX = minX + cg.rect.size.x;
        let maxY = minY + cg.rect.size.y;
        return new Vector2(
            UTILITY.randRange(minX, maxX),
            UTILITY.randRange(minY, maxY)
        );
	};
	gen.canPlace = function(entity){
		for(let otherEnt of gen.data.entities){
			let rect = entity.getColRect();
			let otherRect = otherEnt.getColRect();
			if(rect.overlaps(otherRect)){
				return false;
			}
		}
		return true;
	};
	gen.init();
	return gen;
};
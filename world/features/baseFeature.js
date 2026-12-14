/*##############################################################################
# 
##############################################################################*/

WORLD.Terrain.Feature.baseFeature = function(generator, _footprint){
	let baseFeature = {
		gen: generator,
		density: 0.1, // percentage fill
		footprint: _footprint,
		batchSize: 10,
		doneGenerating: false
	};
	// Returns true when finished
	baseFeature.generateStep = function(){
		if(baseFeature.doneGenerating){
			console.log("baseFeature.generateStep doneGenerating");
			return;
		}
		if(baseFeature.footprint == null || baseFeature.footprint.length == 0){
			// Nothing to generate. Done!
			console.log("baseFeature.generateStep footprint empty");
			baseFeature.doneGenerating = true;
			return true;
		}
		for(let i = 0; i < baseFeature.batchSize; i++){
			if(baseFeature.footprint.length > 0){
				let coords = baseFeature.footprint.shift();
				let rect = baseFeature.gen.featureGrid.getRectByCoords(coords);
				baseFeature.generate(rect);
			}
		}
		if(baseFeature.footprint.length == 0){
			console.log("footprint was 0. Done generating");
			baseFeature.doneGenerating = true;
		}
		return baseFeature.doneGenerating;
	};
	baseFeature.calculateEntityCount = function(rect, entity){
		let area = rect.area();
		let entArea = entity.collider.rect.area();
		let maxEnts = area / entArea;
		return Math.trunc(maxEnts * baseFeature.density);
	};
	baseFeature.generate = function(rect){
		// Override this for specific generation logic
	};
	return baseFeature;
};
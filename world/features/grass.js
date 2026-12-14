WORLD.Terrain.Feature.grass = function(generator, footprint){
	let grass = WORLD.Terrain.Feature.baseFeature(generator, footprint);
	grass.generate = function(rect){
		console.log("Generating feature at " + rect.toString());
		let grassCount = grass.calculateEntityCount(rect, ENTITYFACTORY.Grass());
		let i = 0;
		while(i < 1000 && grassCount > 0){
			i++;
			let ent = ENTITYFACTORY.Grass();
			ent.position = rect.randomPoint().snapToGrid(16);
			if(grass.gen.canPlace(ent)){
				grass.gen.placeEntity(ent);
				grassCount--;
			}
			else{
				//console.log("Can't place ent at " + ent.pos.toString());
			}
		}
	};
	return grass;
};
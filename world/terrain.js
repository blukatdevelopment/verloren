/*##############################################################################
# contains terrain and climate data for a given overworld cell.
##############################################################################*/
WORLD.Terrain.Biomes = {};
WORLD.Terrain.Biomes.Water = "water";
WORLD.Terrain.Biomes.Sand = "Sand";
WORLD.Terrain.Biomes.Steppe = "Steppe";
WORLD.Terrain.Biomes.Grass = "Grass";
WORLD.Terrain.Biomes.Forest = "Forest";
WORLD.Terrain.Biomes.Rock = "Rock";
WORLD.Terrain.Biomes.Snow = "Snow";
WORLD.Terrain.new = function(){
	let t = {
		biome: WORLD.Terrain.Biomes.Grass,
		elevation: 0, // 1 to 5
		humidity: 0, // 1 to 5
		heat: 0 // 1 to 5
	};

	return t;
};
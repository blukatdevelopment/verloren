/*##############################################################################
# Used to grow crops
##############################################################################*/

ENTITY.Plot = {};
ENTITY.Plot.new = function(){
	let p = ENTITY.baseEntity.new();
	p.crop = null;

	p.onInteract = function(interaction){
		if(interaction == null || interaction.initiator == null){
			return;
		}
		if(p.crop != null){
			// Don't double plant
			return; 
		}
		let actor = interaction.initiator;
		if(actor.stats == null || !actor.stats.consumeEnergy(1)){
			// Planting seeds is hard work and requires energy
			return;
		}
		let item = actor.activeItem();
		if(item == null || item.getCrop == null){
			return;
		}
		let crop = item.getCrop();
		crop.placeOnPlot(p.position.clone());
		crop.plot = p;
		p.crop = crop;
		crop.birthDate = TIME.now();
		SCENE.createEntity(crop);
		actor.removeSelected(1);
	};
	return p;
};
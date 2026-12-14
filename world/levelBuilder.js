WORLD.Cell.Builder = {};
WORLD.Cell.Builder.new = function(featureGenerator){
	let cb = {
		finished: false,
		gen: featureGenerator
	};
	cb.buildStep = function(){
		cb.finished = cb.gen.generateStep();
	};
	return cb;
};
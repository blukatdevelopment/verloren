WORLD.Cell.Builder = {};
WORLD.Cell.Builder.new = function(features){
	let cb = {
		finished: false,
		steps: []
	};
    for(let feature of features){
        cb.steps.push(...feature.steps);
    }
	cb.buildStep = function(){
        if(cb.finished){
            return true;
        }
        if(cb.steps == null || cb.steps.length < 1){
            cb.finished = true;
            return true;
        }
        let step = cb.steps.shift();
        step();
        cb.finished = cb.steps.length == 0;
        return cb.finished;
	};
	return cb;
};
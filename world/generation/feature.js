/*##############################################################################
# Object used to place entities on a portion of a level
##############################################################################*/
function LevelFeature(data, stepBuilder, footprint, featureGrid){
        this.data = data;
        this.finished = false;
        this.steps = [];
        this.footprint = footprint;
        this.stepBuilder = stepBuilder;
        this.featureGrid = featureGrid;
        this.buildSteps();
};

const LevelFeaturePrototype = {
    executeStep(){
        // Returns true on completion.
        if(this.finished){
            return true;
        }
        if(this.steps == null || f.steps.length == 0){
            this.finished = true;
            return true;
        }
        let step = this.steps.shift();
        step();
        return this.steps.length == 0;
    },
    buildSteps(){
        for(let coords of this.footprint){
            let rect = this.featureGrid.getRectByCoords(coords);
            this.steps.push(...this.stepBuilder(this.data, rect));
        }
    }
};

Object.assign(LevelFeature.prototype, LevelFeaturePrototype);
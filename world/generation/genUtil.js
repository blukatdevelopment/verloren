/*##############################################################################
# Helper methods for level generation
##############################################################################*/
GENERATE.featureCellSize = 256;
GENERATE.entityBatchSize = 25;

GENERATE.getBuilder = function(data){
    return WORLD.Cell.Builder.new( GENERATE.getFeatures(data));
}

GENERATE.getFeatures = function(data){
    let featureGrid = GENERATE.featureGrid(data);
    // TODO: biome selection logic
    return GENERATE.meadow(data, featureGrid);
};

GENERATE.featureGrid = function(data){
    let size = Math.trunc(data.levelRect.size.x / GENERATE.featureCellSize);
    return UTILITY.Grid.new(size, GENERATE.featureCellSize);
}

GENERATE.addFeature = function(data, feature, featureGrid){
    console.log(feature);
    for(let coords of feature.footprint){
        featureGrid.setCellByCoords(coords, feature);
    }
};

GENERATE.blockPlacementSteps = function(data, rect, entConstructor, density){
    let steps = [];
    let entCount = GENERATE.getEntityCount(
        rect,
        entConstructor(),
        density
    );
    steps.push(...GENERATE.batchPlacementSteps(
        data, rect, entConstructor, entCount
    ));
    return steps;
};

GENERATE.batchPlacementSteps = function(data, rect, constructor, count){
    let steps = [];
    let batchSize = GENERATE.entityBatchSize;
    let fullBatches = Math.trunc(count/batchSize);
    let partialBatch = count % batchSize;
    for(let i = 0; i < fullBatches; i++){
        steps.push(() => {
            GENERATE.placeInRect(data, rect, constructor, batchSize)
        });
    }
    if(partialBatch > 0){
        steps.push(() => {
            GENERATE.placeInRect(data, rect, constructor, partialBatch)
        });
    }
    return steps;
};

GENERATE.getEntityCount = function(rect, entity, density){
    let area = rect.area();
    let entArea = entity.collider.rect.area();
    let maxEnts = area / entArea;
    return Math.trunc(maxEnts * density);
};

GENERATE.placeInRect = function(data, rect, constructor, entCount){
    let i = 0;
    let limit = 50;
    if(limit < entCount){
        limit = entCount;
    }
    while(i < limit && entCount > 0){
        i++;
        let ent = constructor();
        // Player should have to manually pick up placed stacks
        ent.canPassivePickup = false;
        ent.position = rect.randomPoint().snapToGrid(16);
        if(GENERATE.canPlaceEntity(ent, data)){
            GENERATE.placeEntity(ent, data);
            entCount--;
        }
    }
};

GENERATE.canPlaceEntity =  function(entity, data){
    for(let otherEnt of data.entities){
        let rect = entity.getColRect();
        let otherRect = otherEnt.getColRect();
        if(rect.overlaps(otherRect)){
            return false;
        }
    }
    return true;
};

GENERATE.placeEntity = function(entity, data){
    data.entities.push(entity);
};

GENERATE.tryPlaceEntity = function(entity, data){
    if(GENERATE.canPlaceEntity(entity, data)){
        GENERATE.placeEntity(entity, data);
        return true;
    }
    return false;
};


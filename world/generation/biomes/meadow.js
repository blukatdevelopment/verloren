GENERATE.meadow = function(data, featureGrid){
    let features = [];

    let grass = new LevelFeature(
        data,
        GENERATE.Grass.patch,
        featureGrid.getEmptyCoordsList(),
        featureGrid
    );
    GENERATE.addFeature(data, grass, featureGrid);
    features.push(grass);

    return features;
};
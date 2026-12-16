GENERATE.meadow = function(data, featureGrid){
    let features = [];
    let cells = featureGrid.getEmptyCoordsList();
    let coverGrassCells = [];
    UTILITY.shuffle(cells);
    let cellCount = cells.length;

    // 20% bush cover, reserve cells
    let bushPatchCount = Math.ceil(cellCount * 0.2);
    let bushPatches = new LevelFeature(
        data,
        GENERATE.Bushes.patch,
        UTILITY.shiftX(cells, bushPatchCount),
        featureGrid
    );
    GENERATE.addFeature(data, bushPatches, featureGrid);
    features.push(bushPatches);
    coverGrassCells.push(...bushPatches.footprint);

    // Drop some boulders in, reserve cells
    let boulderCount = Math.ceil(cellCount * 0.05);
    let boulders = new LevelFeature(
        data,
        GENERATE.Boulders.single,
        UTILITY.shiftX(cells, boulderCount),
        featureGrid
    );
    GENERATE.addFeature(data, boulders, featureGrid);
    features.push(boulders);
    coverGrassCells.push(...boulders.footprint);

    // Sprinkle trees in, but don't reserve the cells
    let treeCount = Math.ceil(cellCount * 0.4);
    let trees = new LevelFeature(
        data,
        GENERATE.Trees.sparse,
        RANDOM.choiceX(cells, treeCount),
        featureGrid
    );
    features.push(trees);

    // Sprinkle bushes in, but don't reserve the cells
    let sparseBushesCount = Math.ceil(cellCount * 0.5);
    let sparseBushes = new LevelFeature(
        data,
        GENERATE.Bushes.sparse,
        RANDOM.choiceX(cells, sparseBushesCount),
        featureGrid
    );
    features.push(sparseBushes);


    // Dump grass on everything
    cells.push(...coverGrassCells);
    let grass = new LevelFeature(
        data,
        GENERATE.Grass.patch,
        cells,
        featureGrid
    );
    features.push(grass);

    return features;
};
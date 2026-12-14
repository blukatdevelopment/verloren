// 2D array of squares
UTILITY.Grid = {};
UTILITY.Grid.new = function(_size, _cellSize){
    let grid = {
        size: _size,
        cellSize: _cellSize,
        cells: []
    };

    grid.init = function(){
        for(let i = 0; i< grid.size*grid.size; i++){
            grid.cells.push(null);
        }
    };
    grid.posToCellIndex = function(position){
        let cellSize = PHYSICS.CollisionCellSize;
        let gridX = Math.floor(position.x / cellSize);
        let gridY = Math.floor(position.y / cellSize);
        return gridX + (grid.size * gridY)
    };
    grid.getCellByPoint = function(point){
        let index = grid.posToCellIndex(point);
        return grid.cells[index];
    };
    grid.getCellCoords = function(position){
        let index = grid.posToCellIndex(position);
        let y = Math.trunc(index / grid.size);
        let x = index % grid.size;
        return new Vector2(x, y);
    };
    grid.getRectByCoords = function(coords){
        let x = coords.x * grid.cellSize;
        let y = coords.y * grid.cellSize;
        let w = grid.cellSize;
        let h = grid.cellSize;
        return new Rect(
            new Vector2(x, y),
            new Vector2(w, h)
        );
    };
    grid.getCellByCoords = function(coords){
        if(coords.x < 0 || coords.y < 0){
            return null;
        }
        if(coords.x >= grid.size || coords.y >= grid.size){
            return null;
        }
        let index = grid.coordsToIndex(coords);
        if(index > -1 && index < grid.cells.length){
            return grid.cells[index];
        }
        return null;
    };
    grid.setCellByCoords = function(coords, cell){
        let index = grid.coordsToIndex(coords);
        if(index > -1 && index < grid.cells.length){
            grid.cells[index] = cell;
        }
    };
    grid.coordsToIndex = function(coords){
        let gridX = coords.x;
        let gridY = coords.y;
        return gridX + (grid.size * gridY)
    };
    grid.getCoordsList = function(){
        let coords = [];
        for(let i = 0; i< grid.size; i++){
            for(let j = 0; j<grid.size; j++){
                coords.push({ x: i, y: j});
            }
        }
        return coords;
    };
    grid.getEmptyCoordsList = function(){
        let coords = [];
        for(let i = 0; i< grid.size; i++){
            for(let j = 0; j<grid.size; j++){
                if(grid.getCellByCoords({x: i, y: j}) == null){
                    coords.push({ x: i, y: j});
                }
            }
        }
        return coords;
    };
    grid.init();
    return grid;
};
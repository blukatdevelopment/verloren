
LEVEL.Generate.Cell = {};
LEVEL.Generate.Cell.new = function(data, rect){
    let cg = {
        data: data,
        rect: rect,
        entities: []
    };
    cg.generate = function(){
        cg.generateEntities();
    };
    cg.getRandomPosition = function(){
        let minX = cg.rect.position.x;
        let minY = cg.rect.position.y;
        let maxX = minX + cg.rect.size.x;
        let maxY = minY + cg.rect.size.y;
        return new Vector2(
            UTILITY.randRange(minX, maxX),
            UTILITY.randRange(minY, maxY)
        );
    };
    cg.placeItemsInRect = function(itemName, count, rect){
        for(let i = 0; i < count; i++){
            let stack = ENTITY.ItemStack.new(ITEMS.create(itemName, 1, 0));
            stack.canPassivePickup = false;
            cg.placeEntityRandomly(stack);
        }
    };
    cg.placeEntitiesInRect = function(constructor, count, rect){
        for(let i = 0; i < count; i++){
            cg.placeEntityRandomly(constructor());
        }
    };
    cg.placeEntityInRect = function(entity, rect){
        let iterations = 0;

        while(iterations < 5000){
            iterations++;
            entity.position = cg.getRandomPosition();
            if(cg.canPlace(entity)){
                iterations = 5000;
            }
        }

        cg.addEntity(entity);
    };
    cg.placeItemsRandomly = function(itemName, count){
        for(let i = 0; i < count; i++){
            let stack = ENTITY.ItemStack.new(ITEMS.create(itemName, 1, 0));
            stack.canPassivePickup = false;
            cg.placeEntityRandomly(stack);
        }
    };
    cg.placeEntitiesRandomly = function(constructor, count){
        for(let i = 0; i < count; i++){
            cg.placeEntityRandomly(constructor());
        }
    };
    cg.placeEntityRandomly = function(entity){
        let iterations = 0;

        while(iterations < 5000){
            iterations++;
            entity.position = cg.getRandomPosition();
            if(cg.canPlace(entity)){
                iterations = 5000;
            }
        }

        cg.addEntity(entity);
    };
    cg.canPlace = function(_entity){
        for(let entity of cg.entities){
            if(_entity.collider.overlaps(entity.collider)){
                return false;
            }
        }
        if(!_entity.collider.absoluteRect().isInside(cg.rect)){
            return false; 
        }
        return true;
    };
    cg.addEntity = function(entity){
        cg.data.entities.push(entity);
        cg.entities.push(entity);
    };
    cg.generateEntities = function(){};
    return cg;
};

LEVEL.Generate.Cell.placeNorthDoors = function(data){
    let levelWidth = data.levelRect.size.x;
    let step = 256;
    let steps = Math.trunc(levelWidth/step);
    if(levelWidth%step != 0){
        // Cover any remainder
        steps++;
    }
    for(let i = 0; i < steps; i++){
        let door = ENTITYFACTORY.CellBoundaryNorth();
        door.position = new Vector2(i * step, 0);
        data.entities.push(door);
        data.northDoors.push(door);
    }
};

LEVEL.Generate.Cell.placeSouthDoors = function(data){
    let levelWidth = data.levelRect.size.x;
    let step = 256;
    let steps = Math.trunc(levelWidth/step);
    if(levelWidth%step != 0){
        // Cover any remainder
        steps++;
    }
    for(let i = 0; i < steps; i++){
        let door = ENTITYFACTORY.CellBoundarySouth();
        door.position = new Vector2(i * step, data.levelRect.size.y-16);
        data.entities.push(door);
        data.southDoors.push(door);
    }
};

LEVEL.Generate.Cell.placeEastDoors = function(data){
    let levelHeight = data.levelRect.size.y;
    let step = 256;
    let steps = Math.trunc(levelHeight/step);
    if(levelHeight%step != 0){
        // Cover any remainder
        steps++;
    }
    for(let i = 0; i < steps; i++){
        let door = ENTITYFACTORY.CellBoundaryEast();
        door.position = new Vector2(data.levelRect.size.x-16, i * step);
        data.entities.push(door);
        data.eastDoors.push(door);
    }
};

LEVEL.Generate.Cell.placeWestDoors = function(data){
    let levelHeight = data.levelRect.size.y;
    let step = 256;
    let steps = Math.trunc(levelHeight/step);
    if(levelHeight%step != 0){
        // Cover any remainder
        steps++;
    }
    for(let i = 0; i < steps; i++){
        let door = ENTITYFACTORY.CellBoundaryWest();
        door.position = new Vector2(0, i * step);
        data.entities.push(door);
        data.westDoors.push(door);
    }
};
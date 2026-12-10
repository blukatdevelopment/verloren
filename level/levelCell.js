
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
        return VECTOR2.new(
            UTILITY.randRange(minX, maxX),
            UTILITY.randRange(minY, maxY)
        );
    };
    cg.placeItemsRandomly = function(itemName, count){
        for(let i = 0; i < count; i++){
            let stack = ENTITY.ItemStack.new(ITEMS.create(itemName, 1, 0));
            stack.canPassivePickup = false;
            cg.placeEntityRandomly(stack);
        }
    }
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

LEVEL.Generate.Cell.placeNorthDoor = function(data){
    let door = ENTITYFACTORY.CellBoundaryNorth();
    door.position = VECTOR2.new(0, 0);
    data.entities.push(door);
    data.northDoor = door;
};

LEVEL.Generate.Cell.placeSouthDoor = function(data){
    let door = ENTITYFACTORY.CellBoundarySouth();
    door.position = VECTOR2.new(0, SETTINGS.DefaultLevelTileSize-16);
    data.entities.push(door);
    data.southDoor = door;
};

LEVEL.Generate.Cell.placeEastDoor = function(data){
    let door = ENTITYFACTORY.CellBoundaryEast();
    door.position = VECTOR2.new(SETTINGS.DefaultLevelTileSize-16, 0);
    data.entities.push(door);
    data.eastDoor = door;
};

LEVEL.Generate.Cell.placeWestDoor = function(data){
    let door = ENTITYFACTORY.CellBoundaryWest();
    door.position = VECTOR2.new(0, 0);
    data.entities.push(door);
    data.westDoor = door;
};
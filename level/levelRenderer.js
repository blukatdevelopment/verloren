/*##############################################################################
# Level Renderer
##############################################################################*/
LEVEL.Renderer = {};
LEVEL.Renderer.new = function(){
    let lr = {
        player: null,
        entities: [],
        updateList: [],
        scenery: [], // excluded from collisions
        ui: null,
        lighting: GRAPHICS.LightingController.new(),
        levelRect: null,
        data: null,
        drawTasks: []
    };
    lr.init = function(){
        GRAPHICS.setDisplayMode(DISPLAY_MODES.camera);
        lr.physics = PHYSICS.Controller.new();
    };
    lr.linkPlayer = function(player){
        lr.player = player;
        lr.addEntity(lr.player);
        lr.ui = UI.COMPONENTS.PlayerUIManager.new();
        lr.ui.linkActor(lr.player);
    };
    lr.unlinkEntities = function(){
        let entities = lr.entities;
        for(let entity of entities){
            lr.removeEntity(entity);
        }
        if(lr.player){
            lr.removeEntity(lr.player);
        }
        lr.updateList = [];
    }
    lr.loadData = function(data){
        if(data == null){
            console.log("Tried to load null level data");
            return;
        }
        // Save player's position on current level
        if(lr.data && lr.player){
            console.log("Saving player position");
            lr.data.playerPosition = lr.player.position;
        }

        console.log("Loading level " + data.name);
        lr.data = data;
        lr.physics.clear();
        lr.physics.levelData = data;
        lr.physics.refreshCollisionGrid();
        lr.scenery = [];
        lr.unlinkEntities();
        lr.linkPlayer(SESSION.GetPlayer());
        if(data.levelRect){
            lr.levelRect = data.levelRect;
        }
        if(lr.data.darkness != 0){
            lr.lighting.setDarkness(lr.data.darkness);
        }
        
        for(let entity of data.entities){
            lr.addEntity(entity);
        }
        if(data.playerPosition){
            lr.placeEntityNear(data.playerPosition, lr.player);
        }
        lr.physics.refreshRigidCollidersList();         
    };
    lr.getData = function(){
        let data = lr.data;
        data.entities = [];
        for(let entity of lr.entities){
            if(!entity.isPlayer()){
                data.entities.push(entity);
            }
        }
        return data;
    };
    lr.clearData = function(){
        lr.data = null;
        lr.entities = [];
        lr.updateList = [];
    }
    lr.update = function(){
        SESSION.Update();
        if(lr.data && lr.data.darkness == 0){
            lr.lighting.setDarkness(SESSION.GetDarkness());    
        }
        
        if(SCENE.getGameState() === GAMESTATES.play){
            for(let entity of lr.updateList){
                if(entity){
                  entity.update();
                }
            }
        }
        if(lr.ui){
            lr.ui.update();
        }
        lr.updateCursor();
        lr.drawLevel();
    };
    lr.cursorInRange = function(){
        if(lr.player == null){
            return false;
        }
        let pos = GRAPHICS.getWorldCursor();
        let walkerPos = lr.player.centeredPosition();
        let distance = pos.distance(walkerPos);
        return distance < SETTINGS.interactionRange;
    };
    lr.updateCursor = function(){
        if(lr.cursorInRange()){
            SCENE.updateCursor(SPRITES.static.cursors.roundBlack);
          }
          else{
            SCENE.updateCursor(SPRITES.static.cursors.roundRed);
          }
    };
    lr.drawLevel = function(){
        GRAPHICS.clearCanvas();
        if(lr.data == null){
            return;
        }
        if(lr.data.backgroundColor){
            GRAPHICS.fillBox(0,0, 400, 400, lr.data.backgroundColor);
        }
        for(let renderer of lr.scenery){
            renderer.draw();
        }
        for(let ent of lr.getRenderSortedEntities()){
            ent.draw();
        }
        lr.lighting.draw();
        if(lr.drawTasks){
            for(let task of lr.drawTasks){
                task();
            }
            lr.drawTasks = [];
        }
        if(lr.ui){
            lr.ui.draw();    
        }
    }
    lr.getRenderSortedEntities = function(){
        let onScreen = [];
        for(let ent of lr.entities){
            if(GRAPHICS.isOnScreen(ent.getSpriteRect())){
                onScreen.push(ent);
            }
        }
        onScreen.sort((a, b) => {
            if(a.renderLayer < b.renderLayer){
                return -1;
            }
            if(a.renderLayer > b.renderLayer){
                return 1;
            }
            let aY = a.position.y + a.getSpriteRect().size.y;
            let bY = b.position.y + b.getSpriteRect().size.y;
            if(aY < bY){
                return -1;
            }
            if(aY > bY){
                return 1;
            }
            return 0;
        });
        return onScreen;
    };
    lr.addEntity = function(entity){
        if(entity == null){
            console.log("Entity was null");
            return;
        }
        lr.entities.push(entity);
        lr.physics.registerCollider(entity.collider);
        if(entity.updateNeeded()){
            lr.updateList.push(entity);
        }
    };
    lr.destroyEntity = function(entity){
      if(entity == lr.player){
        console.log("Game over!");
        UTILITY.restartGame();
      }
      // Removes entity after update loop completes.
      UTILITY.delayExecute(0, () => { lr.removeEntity(entity); });
    };
    lr.removeEntity = function(entity){
      lr.updateList = lr.updateList.filter((ent) => ent.entityId !== entity.entityId);
      lr.entities = lr.entities.filter((ent) => ent.entityId !== entity.entityId);
      lr.physics.unregisterCollider(entity.getCollider());
    };
    lr.notification = function(message){
        if(lr.ui){
            lr.ui.notificationsBar.notification(message);
        }
    };
    lr.emitLight = function(light){
        if(lr.lighting){
            lr.lighting.emitLight(light);
        }
    }
    lr.boundsCheck = function(rect){
        if(lr.levelRect == null){
            console.log("Level rect is null");
            return false;
        }
        if(!rect.isInside(lr.levelRect)){
            return false;
        }
        return true;
    };
    lr.placeEntityNear = function(position, entity){
        // Step 0: Refresh physics controller, as this
        // function is often called right after level load
        lr.physics.refresh();


        // Step 1: move in bounds
        entity.position = position;
        entity.position = lr.moveInBounds(entity.collider.absoluteRect());

        // Step 2: Prevent overlap with other colliders
        lr.fixOverlap(entity);

        // step 3: fix camera position
        lr.fixCameraPos();
        
    };
    lr.moveInBounds = function(rect){
        let position = rect.position;
        let rTopLeft = rect.topLeft();
        let rBottomRight = rect.bottomRight();
        let lrTopLeft = lr.levelRect.topLeft();
        let lrBottomRight = lr.levelRect.bottomRight();
        if(rTopLeft.x < lrTopLeft.x){
            position.x = lrTopLeft.x +1;
        }
        if(rBottomRight.x > lrBottomRight.x){
            position.x = lrBottomRight.x - rect.size.x -1;
        }
        if(rTopLeft.y < lrTopLeft.y){
            position.y = lrTopLeft.y +1;
        }
        if(rBottomRight.y > lrBottomRight.y){
            position.y = lrBottomRight.y - rect.size.y -1;
        }
        return position;
    };
    lr.fixOverlap = function(entity){
        let i = 0;
        let collision = lr.physics.checkForCollision([entity.entityId], entity.collider);
        let sides = lr.levelRect.whatSidesIsPointOn(entity.position);
        if(sides.length == 0){
            sides.push(DIRECTIONS.randomCardinal());
        }
        // Ope! I'm just gonna scooch on over (away from level edge)
        let directionToScooch = DIRECTIONS.opposite(sides[0]);
        while(collision && i < 5000){
            let other = collision.first.parent.entityid == entity.entityId ? collision.second : collision.first;
            let otherRect = other.absoluteRect();
            let entRect = entity.collider.absoluteRect();

            entRect.moveToSide(otherRect, directionToScooch);
            entity.position = entRect.position;

            collision = lr.physics.checkForCollision([entity.entityId], entity.collider);
            i++;
        }
        if(i > 1000){
            console.log("Maximum scooches exceeded");
        }
    };
    lr.fixCameraPos = function(){
        let cam = GRAPHICS.getCamera();
        GRAPHICS.centerCamera(new Vector2(lr.player.position.x, lr.player.position.y), true);
        cam.rect.position = lr.moveInBounds(cam.rect);
    };
    lr.queueDrawTask = function(func){
        lr.drawTasks.push(func);
    };
    return lr;
};

/*
rect1 [(10, 10), (32, 32)]
rect2 [(1, 1), (32, 32)]

delta = (9, 9)


*/
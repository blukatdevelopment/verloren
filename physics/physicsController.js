PHYSICS.Controller = {};
PHYSICS.Controller.new = function(){
    let ctl = {
        colliders: [],
        rigidColliders: [],
        collisionGrid: null,
        levelData: null
    };
    ctl.registerCollider = function(collider){
        ctl.colliders.push(collider);
        collider.controller = ctl;
        if(ctl.collisionGrid){
            ctl.collisionGrid.addCollider(collider);
        }
        
    };
    ctl.unregisterCollider = function(collider){
        ctl.colliders = ctl.colliders.filter((cl) => cl !== collider);
        ctl.collisionGrid.removeCollider(collider);
    };
    ctl.checkForCollision = function(excludeList, collider){
        // Used by BoxCollider.moveAndCollideShort()
        let colliders = ctl.getLocalColliders(collider.absoluteRect().position);
        for(let cl of colliders){
            if(cl.parent && !excludeList.includes(cl.parent.getEntityId())){
                if(cl.parent.getEntityId() == 1){
                    let str = cl.toString() + ", " + collider.toString() + ", " + collider.overlaps(cl);
                };
                if(collider.overlaps(cl)){
                    let col = new Collision(collider, cl);
                    return col;
                }
            }
        }
        return null;
    };
    ctl.getLocalColliders = function(point){
        if(ctl.collisionGrid == null){
            return ctl.rigidColliders;
        }

        let cellCoords = ctl.collisionGrid.getCellCoords(point);
        let ret = [];
        for(let i = -1; i < 2; i++){
            for(let j = -1; j < 2; j++){
                let offset = new Vector2(i, j);
                ret.push(...ctl.collisionGrid.getCollidersAtCell(cellCoords.add(offset)));
            }
        }
        return ret;
    };
    ctl.getCollidersByPoint = function(excludeList, point){
        let cols = [];
        for(let cl of ctl.colliders){
            if(cl.parent && !excludeList.includes(cl.parent.getEntityId())){
                if(cl.contains(point)){
                    cols.push(cl);
                }
            }
        }
        return cols;
    };
    ctl.rectHitScan = function(excludeList, rect){
        let cols = [];
        for(let cl of ctl.colliders){
            if(cl.parent && !excludeList.includes(cl.parent.getEntityId())){
                let otherRect = cl.absoluteRect();
                if(otherRect.overlaps(rect)){
                    cols.push(cl);
                }
            }
        }
        return cols;
    };
    ctl.update = function(){
        if(ctl.levelData == null || ctl.levelData.levelRect == null){
            console.log("No level rect for physics calculations");
            return;
        }
        ctl.refreshRigidCollidersList();
        ctl.refreshCollisionGrid();
    };
    ctl.refreshRigidCollidersList = function(){
        ctl.rigidColliders = [];
        for(let collider of ctl.colliders){
            if(collider.rigid){
                ctl.rigidColliders.push(collider);
            }
        }
    };
    ctl.refreshCollisionGrid = function(){
        let levelSize = ctl.levelData.levelRect.size.x;
        let size = Math.ceil(levelSize / PHYSICS.CollisionCellSize);
        ctl.collisionGrid = PHYSICS.CellGrid.new(ctl.rigidColliders, size);
    };
    ctl.refresh = function(){
        ctl.refreshRigidCollidersList();
        ctl.refreshCollisionGrid();
    }
    return ctl;
};
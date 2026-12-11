// Assuming only box colliders will exist.
function BoxCollider(){
    this.parent = null;
    this.rigid = true;
    this.rect = new Rect(new Vector2(0, 0), new Vector2(0, 0));
    this.controller = null;
};

const BoxColliderPrototype = {
    absoluteRect(){
        let pos = this.rect.position;
        if(this.parent){
            let ppos = this.parent.getPosition();
            pos = new Vector2(ppos.x+pos.x, ppos.y+pos.y);
        }
        let size = this.rect.size;
        let rect = new Rect(pos, size);
        return rect;
    },
    contains(point){
        let rect = this.absoluteRect();
        return rect.contains(point);
    },
    isInside(otherRect){
        let rect = this.absoluteRect();
        return rect.isInside(otherRect);
    },
    // Assumes another box collider
    overlaps(otherCollider){
        let rect = this.absoluteRect();
        let otherRect = otherCollider.absoluteRect();
        return otherRect.overlaps(rect);    
    },
    // Check if collider would remain within the level if moved
    boundsCheck(destination){
        let rect = this.rect.clone();
        rect.position = destination.add(this.rect.position);
        return SCENE.boundsCheck(rect);
    },
    // Makes one check, assuming distance is less than scale
    moveAndCollideShort(destination, suppressCollisionEvents, _excludeList){
        if(this.controller == null || this.parent == null){
            UTILITY.log("BoxCollider.moveAndCollide()", "BoxCollider not assigned to physics controller.", { controller: this.controller == null, parent: this.parent == null});
            return null;
        }
        if(!this.boundsCheck(destination)){
            // Don't move out of bounds.
            return null;
        }
        let previous = this.parent.getPosition();
        this.parent.setPosition(new Vector2(destination.x, destination.y));
        let excludeList = [];
        if(_excludeList != null && _excludeList.length > 0){
            excludeList.push(..._excludeList);
        }
        excludeList.push(this.parent.getEntityId());
        let ret = this.controller.checkForCollision(excludeList, this);
        if(ret){
            if(ret.second.rigid){
                //revert upon collision with rigid collider
                this.parent.setPosition(previous);
                
            }
            if(suppressCollisionEvents == null || !suppressCollisionEvents){
                // Emit collision events
                this.parent.onCollide(ret);
                if(ret.second && ret.second.parent){
                    ret.second.parent.onCollide(ret);
                }
            }
            return ret;
        }
        return null;
    },
    resize(updatedSize){
        this.rect.size = updatedSize.clone();
    },
    reposition(updatedPosition){
        this.rect.position = updatedPosition.clone();
    },
    toString(){
        let parent = "null";
        if(this.parent){
            parent = this.parent.getName();
        }
        let ret = "BoxCollider[Parent: " + parent;
        ret += ", " + this.absoluteRect().toString() + "]";
        return ret;
    }
};

Object.assign(BoxCollider.prototype, BoxColliderPrototype);
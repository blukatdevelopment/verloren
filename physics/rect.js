function Rect(position, size){
    this.position = position;
    this.size = size;
};

const RectPrototype = {
    center(){
        return new Vector2(
            this.position.x + this.size.x/2,
            this.position.y + this.size.y/2
        );
    },
    extents(){
        return new Vector2(
            this.position.x+this.size.x,
            this.position.y+this.size.y
        );
    },
    topRight(){
        return new Vector2(
            this.position.x+this.size.x,
            this.position.y
        );
    },
    topLeft(){
        return this.position;
    },
    bottomRight(){
        return this.extents();
    },
    bottomLeft(){
        return new Vector2(
            this.position.x,
            this.position.y+this.size.y
        );
    },
    rightEdge(){
        return SHAPES.Line.new(this.topRight(), this.bottomRight());
    },
    leftEdge(){
        return SHAPES.Line.new(this.topLeft(), this.bottomLeft());
    },
    topEdge(){
        return SHAPES.Line.new(this.topLeft(), this.topRight());
    },
    bottomEdge(){
        return SHAPES.Line.new(this.bottomLeft(), this.bottomRight());
    },
    getEdges(){
        let edges = [];
        edges.push(this.rightEdge());
        edges.push(this.leftEdge());
        edges.push(this.topEdge());
        edges.push(this.bottomEdge());
        return edges;
    },
    // Returns polygonal points
    getPoints(){
        let points = [
            this.topLeft(),
            this.topRight(),
            this.bottomLeft(),
            this.bottomRight()
        ];
        return points;
    },
    contains(point){
        let tl = this.topLeft();
        let br = this.bottomRight();
        if(point.x >= tl.x && point.x <= br.x){
            if(point.y >= tl.y  && point.y <= br.y){
                return true;
            }
        }
        return false;
    },
    isInside(otherRect){
        return otherRect.contains(this.topLeft()) &&
            otherRect.contains(this.topRight()) &&
            otherRect.contains(this.bottomLeft()) &&
            otherRect.contains(this.bottomRight());
    },
    overlaps(otherRect){
        let tl1 = this.topLeft();
        let br1 = this.bottomRight();
        let tl2 = otherRect.topLeft();
        let br2 = otherRect.bottomRight();

        let above = tl1.y > br2.y;
        let below = tl2.y > br1.y;
        let toRight = tl1.x > br2.x;
        let toLeft = tl2.x > br1.x;
        if(above || below || toRight || toLeft){
            return false;
        }
        return true;
    },
    recenter(point){
        let halfSize = new Vector2(this.size.x/2, this.size.y/2);
        this.position = new Vector2(point.x-halfSize.x, point.y-halfSize.y);
    },
    whatSidesIsPointOn(point){
        let center = this.center();
        let ret = [];
        if(point.x > center.x){
            ret.push(DIRECTIONS.east);
        }
        if(point.x < center.x){
            ret.push(DIRECTIONS.west);
        }
        if(point.y > center.y){
            ret.push(DIRECTIONS.east);
        }
        if(point.y < center.y){
            ret.push(DIRECTIONS.west);
        }
        return ret;
    },
    moveToSide(otherRect, direction){
      let orTopLeft = otherRect.topLeft();
      let orBottomRight = otherRect.bottomRight();

      if(direction == DIRECTIONS.north){
        this.position.y = orTopLeft.y - (this.size.y + 1);
      }
      if(direction == DIRECTIONS.south){
        this.position.y = orTopLeft.y + 1;
      }
      if(direction == DIRECTIONS.east){
        this.position.x = orBottomRight.x + 1;
      }
      if(direction == DIRECTIONS.west){
        this.position.x = orTopLeft.x - (this.size.x + 1);
      }
    },
    area(){
        return this.size.x * this.size.y;
    },
    randomPoint(){
        let tl = this.topLeft();
        let br = this.bottomRight();
        return new Vector2(
            UTILITY.randRange(tl.x, br.x),
            UTILITY.randRange(tl.y, br.y)
        );
    },
    toString(){
        let ret = "Rect[";
        ret += this.position.toString();
        ret += ", " + this.size.toString();
        ret += "]";
        return ret;
    },
    clone(){
        return new Rect(this.position.clone(), this.size.clone());
    }
};

Object.assign(Rect.prototype, RectPrototype);
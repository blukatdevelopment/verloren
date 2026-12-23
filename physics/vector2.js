
function Vector2(x, y){
    this.x = x;
    this.y = y;
};

const Vector2Prototype = {

    equals(other){
        return this.x == other.x && this.y == other.y;
    },
    distance(point){
        var a = this.x - point.x;
        var b = this.y - point.y;

        return Math.sqrt( a*a + b*b );
    },
    add(otherVector){
        return new Vector2(this.x + otherVector.x, this.y + otherVector.y);
    },
    subtract(otherVector){
        return new Vector2(this.x - otherVector.x, this.y - otherVector.y);
    },
    multiply(otherVector){
        return new Vector2(this.x * otherVector.x, this.y * otherVector.y);
    },
    toString(){
        return "{" + this.x + ", " + this.y + "}";
    },
    snapToGrid(gridSize){
        let ret = this.clone();
        ret.x = Math.trunc(ret.x/gridSize) * gridSize;
        ret.y = Math.trunc(ret.y/gridSize) * gridSize;
        return ret;
    },
    directionsToward(other){
        let ret = [];
        if(other.x < this.x){
            ret.push(DIRECTIONS.north);
        }
        if(other.y > this.y){
            ret.push(DIRECTIONS.south);
        }
        if(other.x > this.x){
            ret.push(DIRECTIONS.east);
        }
        if(other.x < this.x){
            ret.push(DIRECTIONS.west);
        }
        return ret;
    },
    move(direction, magnitude){
        let ret = new Vector2(this.x, this.y);
        switch(direction){
          case DIRECTIONS.north:
            ret.y -= magnitude;
          break;
          case DIRECTIONS.south:
            ret.y += magnitude;
          break;
          case DIRECTIONS.east:
            ret.x += magnitude;
          break;
          case DIRECTIONS.west:
            ret.x -= magnitude;
          break;
        }
        return ret;
    },
    moveToward(other, increment){
        let ret = this.clone();
        let delta = 0;
        let dist = 0;
        if(ret.x < other.x){
            delta = Math.abs(ret.x-other.x);
            dist =  delta < increment ? delta : increment;
            ret.x += dist;
        }
        else if(ret.x > other.x){
            delta = Math.abs(ret.x-other.x);
            dist =  delta < increment ? delta : increment;
            ret.x -= dist;
        }
        if(ret.y < other.y){
            delta = Math.abs(ret.y-other.y);
            dist =  delta < increment ? delta : increment;
            ret.y += dist;
        }
        else if(ret.y > other.y){
            delta = Math.abs(ret.y-other.y);
            dist =  delta < increment ? delta : increment;
            ret.y -= dist;
        }

        ret = this.clone();
        if(ret.x < other.x){
            ret.x += increment;
        }
        else if(ret.x > other.x){
            ret.x -= increment;
        }
        if(ret.y < other.y){
            ret.y += increment;
        }
        else if(ret.y > other.y){
            ret.y -= increment;
        }
        return ret;
    },
    clone(){
        return new Vector2(this.x, this.y);
    },
    toJs(){
        return "new Vector2(" + this.x + "," + this.y + ")";
    },
    isNorthOf(other){
        return this.y < other.y;
    },
    isSouthOf(other){
        return this.y > other.y;
    },
    isEastOf(other){
        return this.x > other.x;
    },
    isWestOf(other){
        return this.x < other.x;
    },
    normalize(){
        let ret = new Vector2(0,0);
        if(this.x > 0){
            ret.x = 1;
        }
        if(this.x < 0){
            ret.x = -1;
        }
        if(this.y > 0){
            ret.y = 1;
        }
        if(this.y < 0){
            ret.y = -1;
        }
        return ret;
    },
    // Returns 3x3 grid including these coords.
    getAdjacencyGrid(){
        let center = this.normalize();
        let ret = [];
        for(let i = -1; i < 2; i++){
            for(let j = -1; j < 2; j++){
                let offset = new Vector2(i, j);
                ret.push(center.add(offset));
            }
        }
        return ret;
    }
};

Object.assign(Vector2.prototype, Vector2Prototype);
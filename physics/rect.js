SHAPES.RECT = {};
SHAPES.RECT.new = function(position, size){
    let rect = {
        position: position, // Top left corner
        size: size
    };
    rect.center = function(){
        return VECTOR2.new(
            rect.position.x + rect.size.x/2,
            rect.position.y + rect.size.y/2
        );
    };
    rect.extents = function(){
        return VECTOR2.new(
            rect.position.x+rect.size.x,
            rect.position.y+rect.size.y
        );
    };
    rect.topRight = function(){
        return VECTOR2.new(
            rect.position.x+rect.size.x,
            rect.position.y
        );
    };
    rect.topLeft = function(){
        return rect.position;
    };
    rect.bottomRight = function(){
        return rect.extents();
    };
    rect.bottomLeft = function(){
        return VECTOR2.new(
            rect.position.x,
            rect.position.y+rect.size.y
        );
    };
    rect.rightEdge = function(){
        return SHAPES.Line.new(rect.topRight(), rect.bottomRight());
    };
    rect.leftEdge = function(){
        return SHAPES.Line.new(rect.topLeft(), rect.bottomLeft());
    };
    rect.topEdge = function(){
        return SHAPES.Line.new(rect.topLeft(), rect.topRight());
    };
    rect.bottomEdge = function(){
        return SHAPES.Line.new(rect.bottomLeft(), rect.bottomRight());
    };
    rect.getEdges = function(){
        let edges = [];
        edges.push(rect.rightEdge());
        edges.push(rect.leftEdge());
        edges.push(rect.topEdge());
        edges.push(rect.bottomEdge());
        return edges;
    };
    // Returns polygonal points
    rect.getPoints = function(){
        let points = [
            rect.topLeft(),
            rect.topRight(),
            rect.bottomLeft(),
            rect.bottomRight()
        ];
        return points;
    };
    rect.contains = function(point){
        let tl = rect.topLeft();
        let br = rect.bottomRight();
        if(point.x >= tl.x && point.x <= br.x){
            if(point.y >= tl.y  && point.y <= br.y){
                return true;
            }
        }
        return false;
    };
    rect.isInside = function(otherRect){
        return otherRect.contains(rect.topLeft()) &&
            otherRect.contains(rect.topRight()) &&
            otherRect.contains(rect.bottomLeft()) &&
            otherRect.contains(rect.bottomRight());
    };
    rect.overlaps = function(otherRect){
        let tl1 = rect.topLeft();
        let br1 = rect.bottomRight();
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
    };
    rect.recenter = function(point){
        let halfSize = VECTOR2.new(rect.size.x/2, rect.size.y/2);
        rect.position = VECTOR2.new(point.x-halfSize.x, point.y-halfSize.y);
    };
    rect.whatSidesIsPointOn = function(point){
        let center = rect.center();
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
    };
    rect.moveToSide = function(otherRect, direction){
      let orTopLeft = otherRect.topLeft();
      let orBottomRight = otherRect.bottomRight();

      if(direction == DIRECTIONS.north){
        rect.position.y = orTopLeft.y - (rect.size.y + 1);
      }
      if(direction == DIRECTIONS.south){
        rect.position.y = orTopLeft.y + 1;
      }
      if(direction == DIRECTIONS.east){
        rect.position.x = orBottomRight.x + 1;
      }
      if(direction == DIRECTIONS.west){
        rect.position.x = orTopLeft.x - (rect.size.x + 1);
      }
    };
    rect.toString = function(){
        let ret = "Rect[";
        ret += rect.position.toString();
        ret += ", " + rect.size.toString();
        ret += "]";
        return ret;
    };
    rect.clone = function(){
        return SHAPES.RECT.new(rect.position.clone(), rect.size.clone());
    };

    return rect;
};
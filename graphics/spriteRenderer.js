// Renders a single sprite with no animations
SPRITES.SpriteRenderer = {};
function SpriteRenderer(sprite, position){
  this.sprite = sprite;
  this.position = position;
  this.parent = null;
};

const SpriteRendererPrototype = {
  update(){
    this.draw();
  },
  draw(){
    if(this.sprite == null){
      return;
    }
    let pos = this.position;
    if(this.parent){
      pos = this.parent.getPosition();
    }
    SPRITES.renderSprite(pos.x, pos.y, this.sprite.index, this.sprite.sheet);
  },
  setSprite(newSprite){
    this.sprite = newSprite;
  },
  getRect(){
    if(this.sprite == null){
      return new Rect(new Vector2(0,0), new Vector2(0,0));
    }
    let position = new Vector2(0,0);
    if(this.parent){
      position = this.parent.position;
    }
    return new Rect(
      position,
      new Vector2(this.sprite.sheet.cellResolutionX,this.sprite.sheet.cellResolutionY)
    );
  },
  toString(){
    let ret = "Renderer[";
    ret += "sprite: " + this.sprite.name;
    ret += ", position: " + this.position.toString();
    ret += ", parent: " + parent;
    ret += "]";
    return ret;
  }
};

Object.assign(SpriteRenderer.prototype, SpriteRendererPrototype);
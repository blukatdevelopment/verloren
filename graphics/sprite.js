// A single cell to be rendered by a SpriteRenderer
function Sprite(name, sheet, index){
  this.name = name;
  this.sheet = sheet;
  this.index = index;
};

const SpritePrototype = {
  toString(){
    return "Sprite[" + st.name + ", sheet:" + st.sheet.name + ", index:" + st.index + "]";
  },
  toJs(){
    return "SPRITES.static." + st.sheet.name + "." + st.name;
  }
};

Object.assign(Sprite.prototype, SpritePrototype);
/*##############################################################################
# Base Item object
##############################################################################*/
ITEMS.BaseItem = {};
ITEMS.BaseItem.Properties = [
    "name", "sprite", "quantity", "stackSize", "durability",
    "description", "durabilityMax", "getCrop", "tags", "use",
    "update", "needsUpdate"
];
function BaseItem(){
    this.type = ITEMS.Types.Base;
    this.name = "";
    this.description = "";
    this.sprite = null;
    this.quantity = 1;
    this.stackSize = 1; // Leave 1 to disable stacking
    this.durability = 0;
    this.durabilityMax = 0; // Leave 0 for infinite durability
    this.inventory = null; // The inventory this item is inside
    this.tags = null;
};

const BaseItemPrototype = {
    stackSpace(){
        if(this.stackSize == 0 || this.quantity == this.stackSize){
            return 0;
        }
        else{
            return this.stackSize - this.quantity;
        }
    },
    stack(quantity){
        let space = this.stackSize - this.quantity;
        let quantityStored = space;
        if(space > quantity){
            quantityStored = quantity;
        }
        let overflow = quantity - quantityStored;
        this.quantity += quantityStored;
        return overflow;
    },
    use(actor){},
    clone(){
        let clone = new BaseItem();
        for(let property of ITEMS.BaseItem.Properties){
            clone[property] = this[property];
        }
        return clone;
    },
    toString(){
        let ret = this.name;
        if(this.stackSize > 0){
            ret += "(" + this.quantity + "/" + this.stackSize + ")";
        }
        else{
            ret += "(" + this.quantity + ")"
        }
        return ret;
    }
};

Object.assign(BaseItem.prototype, BaseItemPrototype);

ITEMS.loadBaseItem = function(config){
    let item = new BaseItem();
    item.name = config.name;
    item.description = config.description;
    item.sprite = config.sprite;
    if(Object.hasOwn(config, "stackSize") && config.stackSize > 0){
        item.quantity = 1;
        item.stackSize = config.stackSize;
    }
    if(Object.hasOwn(config, "durabilityMax") && config.durability > 0){
        item.durability = config.durabilityMax;
        item.durability = config.durabilityMax;
    }
    for(let property of ITEMS.BaseItem.Properties){
        UTILITY.copyProperty(config, item, property);
    }
    if(item.use == null){
        item.use = function(){};
    }
    return item;
};
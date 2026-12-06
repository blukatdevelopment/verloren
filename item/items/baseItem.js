/*##############################################################################
# Base Item object
##############################################################################*/
ITEMS.BaseItem = {};
ITEMS.BaseItem.Properties = [
    "name", "sprite", "quantity", "stackSize", "durability",
    "description", "durabilityMax", "getCrop", "tags", "use"
];
ITEMS.BaseItem.new = function(){
    let item = {
        type: ITEMS.Types.Base,
        name: "",
        description: "",
        sprite: null,
        quantity: 1,
        stackSize: 1, // Leave 1 to disable stacking
        durability: 0,
        durabilityMax: 0, // Leave 0 for infinite durability
        inventory: null, // The inventory this item is inside
        tags: null
    };
    // quantity left in this stack
    item.stackSpace = function(){
        if(item.stackSize == 0 || item.quantity == item.stackSize){
            return 0;
        }
        else{
            return item.stackSize - item.quantity;
        }
    };
    item.stack = function(quantity){
        let space = item.stackSize - item.quantity;
        let quantityStored = space;
        if(space > quantity){
            quantityStored = quantity;
        }
        let overflow = quantity - quantityStored;
        item.quantity += quantityStored;
        return overflow;
    };
    item.use = function(actor){};
    item.clone = function(){
        let clone = ITEMS.BaseItem.new();
        for(let property of ITEMS.BaseItem.Properties){
            clone[property] = item[property];
        }
        return clone;
    };
    item.toString = function(){
        let ret = item.name;
        if(item.stackSize > 0){
            ret += "(" + item.quantity + "/" + item.stackSize + ")";
        }
        else{
            ret += "(" + item.quantity + ")"
        }
        return ret;
    };
    return item;
};

ITEMS.loadBaseItem = function(config){
    let item = ITEMS.BaseItem.new();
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
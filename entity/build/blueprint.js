BUILDING.Blueprint = {};
BUILDING.Blueprint.new = function(name, materials, buildingConstructor){
    let b = {
        name: name,
        materials: materials,
        buildingConstructor: buildingConstructor
    };
    b.instance = buildingConstructor();
    b.sprite = b.instance.renderer.sprite;
    b.toString = function(){
        let str = b.name + " materials(";
        for(let material of b.materials){
            str += material.toString() + ",";
        }
        str += ")";
        return str;
    };
    b.materialsNeeded = function(inventory){
        let ret = [];
        for(let material of b.materials){
            let quantNeeded = material.quantity;
            quantNeeded -= inventory.queryItemQuantity(material.itemName);
            if(quantNeeded > 0){
                ret.push(CRAFTING.Ingredient.new(material.itemName, quantNeeded));
            }
        }
        return ret;
    };
    return b;
};
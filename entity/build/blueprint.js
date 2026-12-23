BUILDING.Blueprint = {};
BUILDING.Blueprint.new = function(name, materials, constructor){
    let b = {
        name: name,
        materials: materials,
        constructor: constructor
    };
    let product = constructor();
    b.sprite = product.renderer.sprite;
    b.toString = function(){
        let str = b.name + " materials(";
        for(let material of b.materials){
            str += material.toString() + ",";
        }
        str += ")";
        return str;
    };
    return b;
};
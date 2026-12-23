BUILDING.Blueprint = {};
BUILDING.Blueprint.new = function(name, materials, constructor){
    let b = {
        name: name,
        materials: materials,
        constructor: constructor
    };
    b.instance = constructor();
    b.sprite = b.instance.renderer.sprite;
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
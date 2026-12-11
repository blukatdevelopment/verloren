function Collision(first, second){
    this.first = first; // Initiator
    this.second = second;
};

const CollisionPrototype = {
    toString(){
        let ret = "Collision[";
        ret += this.first.toString();
        ret += ", " + this.second.toString();
        ret += "]";
        return ret;
    }
};
Object.assign(Collision.prototype, CollisionPrototype);
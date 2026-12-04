/*##############################################################################
# Can be broken with a tool, creating a resource.
##############################################################################*/
ENTITY.Breakable = {};
ENTITY.Breakable.new = function(_health, _lootTable, _tags){
    let d = ENTITY.baseEntity.new();
    d.health = _health;
    d.lootTable = _lootTable;
    d.tags = _tags;
    d.onAttacked = function(attackData){
        if(attackData.tags == null || !d.tags.some(tag => attackData.tags.includes(tag))){
            return;
        }
        d.health += attackData.damage;
        if(d.health < 1){
            d.destroy();
        }
        d.damageLabel = UTILITY.formatDamage(attackData.damage);
        d.damageLabelFrames = 12;
    };
    return d;
};
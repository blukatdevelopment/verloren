ACTOR.Names.Deer = "Deer";
ACTORFACTORY.Deer = function(){
  let config = UTILITY.getActorConfig("deer");
  let se = ACTOR.new();
  se.entityType = ENTITY.TYPES.NPC;
  let anm = SPRITES.Animator.new();
  anm.animation = SPRITES.animations[config.name][ACTOR_ANIMATIONS.idleLeft]
  let asm = ACTOR.AnimationStateMachine.new(name, SPRITES.animations[config.name], anm);
  asm.linkToActor(se);
  se.stateMachine = asm;
  let agent = AGENT.SIMPLE_ENEMY.new(se);
  se.agent = agent;
  se.animator = anm;
  se.lockCamera = false;
  se.visionDistance = 256;

  se.setCollider(new BoxCollider());
  se.getCollider().rect.position = new Vector2(13, 0);
  se.getCollider().rect.size = new Vector2(11, 32);
  se.name = ACTOR.Names.Deer;
  se.entityName = ACTOR.Names.Deer;
  se.label = se.name;

  se.attacks.push(STATS.AttackFactory.Unarmed());
  se.activeAttack = se.attacks[0];

  // Deal damage and knock target away
  se.stats = STATS.StatsController.new();
  se.stats.setAttributeValue(STATS.Attributes.healthMax, 3);
  se.stats.setAttributeValue(STATS.Attributes.speed, 1.5);
  se.onInteract = function(){
  };

  let lootTable = ITEMS.LootTable.new();
  lootTable.addItem(ITEMS.getByName(ITEMS.Names.Leather), 1, 4);
  lootTable.addItem(ITEMS.getByName(ITEMS.Names.Venison), 1, 5);
  se.lootTable = lootTable;
  return se;
};

ENTITY.ENTITIES.Deer = ACTORFACTORY.Deer;
ENTITYFACTORY.Deer = ACTORFACTORY.Deer;
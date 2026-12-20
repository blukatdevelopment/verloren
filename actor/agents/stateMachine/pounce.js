/*##############################################################################
# Pursues and attacks target in straight line
##############################################################################*/
AGENT.StateMachine.States.Pounce = function(actor){
    AGENT.StateUtil.Pounce.init(actor);
    if(!AGENT.StateUtil.Pounce.confirmTarget(actor, actor.agentState, actor.agent)){
        return;
    }
    AGENT.StateUtil.Pounce.sprintToward(actor, actor.agentState);
};

AGENT.StateUtil.Pounce = {};
AGENT.StateUtil.Pounce.init = function(actor){
    if(actor.agentState && actor.agentState.pounceInit){
        return;
    }
    let target = null;
    if(actor.agentState && actor.agentState.target){
        target = actor.agentState.target;
    }
    actor.agentState = {
        pounceInit: true,
        target: target
    };
};

AGENT.StateUtil.Pounce.confirmTarget = function(actor, state, agent){
    let vision = actor.visionDistance;
    let target = state.target;
    if(target == null || target.position.distance(actor.position) > vision){
        console.log("Can't see target. Roaming");
        agent.setActiveState(AGENT.StateMachine.StateNames.Roam);
        return false;
    }
    return true;
};

AGENT.StateUtil.Pounce.sprintToward = function(actor, state){
    let target = state.target;
    actor.moveToward(target.centeredPosition());
};
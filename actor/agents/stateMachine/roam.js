/*##############################################################################
# Wandersand pauses in random directions, scanning
##############################################################################*/
AGENT.StateMachine.States.Roam = function(actor){
    AGENT.StateUtil.Roam.init(actor);
    AGENT.StateUtil.Roam.roam(actor, actor.agentState);
    AGENT.StateUtil.Roam.scan(actor, actor.agentState, actor.agent);
};


AGENT.StateUtil.Roam = {};
AGENT.StateUtil.Roam.init = function(actor){
    if(actor.agentState && actor.agentState.roamInit){
        return;
    }
    actor.agentState = {
        roamInit: true,
        target: null,
        nextDirectionChange: Date.now() + (1000 * UTILITY.randRange(1, 5)),
        nextScan: Date.now() + 500
    };
};

AGENT.StateUtil.Roam.roam = function(actor, state){
    if(Date.now() > state.nextDirectionChange){
        state.direction = UTILITY.randRange(DIRECTIONS.north, DIRECTIONS.east);
        state.nextDirectionChange = Date.now() + (1000 * UTILITY.randRange(1, 5));
    }
    if(state.direction != DIRECTIONS.none){
        actor.move(state.direction);
    }
};

AGENT.StateUtil.Roam.scan = function(actor, state, agent){
    if(Date.now() < state.nextScan){
        return;
    }
    state.nextScan = Date.now() + 500;
    let enemies = actor.scanForEnemies();
    if(enemies && enemies.length > 0){
        console.log("Enemies found: attacking");
        state.target = RANDOM.choice(enemies);
        agent.setActiveState(AGENT.StateMachine.StateNames.Attack);
    }
};
AGENT.Slime = {};
AGENT.Slime.new = function(){
    let activeState = AGENT.StateMachine.StateNames.Roam;
    let statesMap = {
        Roam: AGENT.StateMachine.StateNames.Roam,
        Attack: AGENT.StateMachine.StateNames.Pounce
    };
    return new StateMachine(activeState, statesMap);
};
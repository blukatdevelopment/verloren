/*##############################################################################
# Wandersand pauses in random directions, scanning for targets
##############################################################################*/
AGENT.StateMachine.StateNames = {};
AGENT.StateMachine.StateNames.Roam = "Roam";
AGENT.StateMachine.StateNames.Attack = "Attack";
AGENT.StateMachine.StateNames.Pounce = "Pounce";


function StateMachine(activeState, statesMap){
    this.activeState = activeState;
    this.statesMap = statesMap; // name to function name map
    this.actor = null;
};

let StateMachinePrototype = {
    update(){
        if(this.activeState){
            let mappedState = this.statesMap[this.activeState];
            if(this[mappedState]){
                this[mappedState](this.actor);
            }            
        }
    },
    setActiveState(state){
        this.activeState = state;
    }
};

StateMachinePrototype.Roam = AGENT.StateMachine.States.Roam;
StateMachinePrototype.Pounce = AGENT.StateMachine.States.Pounce;

Object.assign(StateMachine.prototype, StateMachinePrototype);
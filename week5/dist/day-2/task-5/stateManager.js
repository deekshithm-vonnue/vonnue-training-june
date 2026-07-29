"use strict";
const initialState = {
    todo: [],
    inProgress: [],
    done: [],
};
//reducer
function reducer(state, action) {
    switch (action.type) {
        case "ADD_CARD":
            return {
                ...state,
                [action.payload.to]: [...state[action.payload.to], action.payload.task],
            };
        case "MOVE_CARD":
            if (!action.payload.from)
                return state;
            return {
                ...state,
                [action.payload.from]: state[action.payload.from].filter((task) => task.id !== action.payload.task.id),
                [action.payload.to]: [...state[action.payload.to], action.payload.task],
            };
        case "REMOVE_CARD":
            return {
                ...state,
                [action.payload.to]: state[action.payload.to].filter((task) => task.id !== action.payload.task.id),
            };
        default:
            return state;
    }
}
//create store
const createStore = (initialState, reducer) => {
    let state = initialState;
    const listeners = [];
    return {
        getState() {
            return state;
        },
        dispatch(action) {
            state = reducer(state, action);
            listeners.forEach((listener) => listener(state));
        },
        subscribe(listener) {
            listeners.push(listener);
        },
    };
};
const store = createStore(initialState, reducer);
console.log("-------Initial state-----------------");
console.log(store.getState());
store.dispatch({
    type: "ADD_CARD",
    payload: { task: { id: 1, name: "Typescript" }, to: "inProgress" },
});
store.dispatch({
    type: "ADD_CARD",
    payload: { task: { id: 2, name: "Js" }, to: "done" },
});
store.dispatch({
    type: "ADD_CARD",
    payload: { task: { id: 3, name: "Task Manger" }, to: "todo" },
});
console.log("-------state after adding-----------------");
console.log(store.getState());
store.dispatch({
    type: "MOVE_CARD",
    payload: {
        task: { id: 3, name: "Task Manger" },
        from: "todo",
        to: "inProgress",
    },
});
console.log("-------state after Moving-----------------");
console.log(store.getState());
store.dispatch({
    type: "REMOVE_CARD",
    payload: { task: { id: 3, name: "Task Manger" }, to: "inProgress" },
});
console.log("-------state after Removing-----------------");
console.log(store.getState());

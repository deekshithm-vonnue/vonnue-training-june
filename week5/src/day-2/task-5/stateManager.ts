// const initialState = {
//   route: {
//     path: "/",
//     params: {},
//   },
//   movies: [],
//   user: "Deekshith",
// };
interface Task {
  id: number;
  name: string;
}

type Status = "todo" | "inProgress" | "done";
interface KanbanboardState {
  todo: Task[];
  inProgress: Task[];
  done: Task[];
}

const initialState: KanbanboardState = {
  todo: [],
  inProgress: [],
  done: [],
};

type KanbanboardActionType = "ADD_CARD" | "REMOVE_CARD" | "MOVE_CARD";

//reducer
function reducer(
  state: KanbanboardState,
  action: {
    type: KanbanboardActionType;
    payload: { task: Task; from?: Status; to: Status };
  },
): KanbanboardState {
  switch (action.type) {
    case "ADD_CARD":
      return {
        ...state,
        [action.payload.to]: [...state[action.payload.to], action.payload.task],
      };
    case "MOVE_CARD":
      if (!action.payload.from) return state;
      return {
        ...state,
        [action.payload.from]: state[action.payload.from].filter(
          (task) => task.id !== action.payload.task.id,
        ),
        [action.payload.to]: [...state[action.payload.to], action.payload.task],
      };
    case "REMOVE_CARD":
      return {
        ...state,
        [action.payload.to]: state[action.payload.to].filter(
          (task) => task.id !== action.payload.task.id,
        ),
      };
    default:
      return state;
  }
}

//create store
const createStore = <S, A extends { type: string }>(
  initialState: S,
  reducer: (state: S, action: A) => S,
) => {
  let state = initialState;
  const listeners: ((State: S) => void)[] = [];
  return {
    getState() {
      return state;
    },
    dispatch(action: A) {
      state = reducer(state, action);
      listeners.forEach((listener) => listener(state));
    },
    subscribe(listener: (State: S) => void) {
      listeners.push(listener);
    },
  };
};

const store = createStore(initialState, reducer);
console.log("-------Initial state-----------------")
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
console.log("-------state after adding-----------------")
console.log(store.getState());
store.dispatch({
  type: "MOVE_CARD",
  payload: {
    task: { id: 3, name: "Task Manger" },
    from: "todo",
    to: "inProgress",
  },
});
console.log("-------state after Moving-----------------")
console.log(store.getState());
store.dispatch({
  type: "REMOVE_CARD",
  payload: { task: { id: 3, name: "Task Manger" }, to: "inProgress" },
});
console.log("-------state after Removing-----------------")
console.log(store.getState());

interface Observable<T> {
  subscribe(observer: Observer<T>): Unsubscribe;
}

type Unsubscribe = () => void;

interface Observer<T> {
  update(data: T): void;
}

class Subject<T> implements Observable<T> {
  observers: Observer<T>[];
  constructor() {
    this.observers = [];
  }
  subscribe(observer: Observer<T>): Unsubscribe {
    this.observers.push(observer);
    return () => {};
  }

  notify(data: T) {
    this.observers.forEach((observer) => observer.update(data));
  }
}

interface Command {
  execute(): void;
  undo(): void;
}

class CommandHistory {
  private history: Command[];
  private redoStack: Command[];

  constructor() {
    this.history = [];
    this.redoStack = [];
  }

  executeCommand(command: Command) {
    command.execute();
    this.history.push(command);
    this.redoStack = [];
  }

  undo() {
    let previous = this.history.pop();

    if (previous) {
      previous.undo();
      this.redoStack.push(previous);
    }
  }

  redo() {
    let next = this.redoStack.pop();
    if (next) {
      next.execute();
      this.history.push(next);
    }
  }
}
// <-------------------------------------------Test------------------------------
///Testing Subject class

const subject = new Subject<string>();
let observer: Observer<string> = {
  update(data: string) {
    console.log(data);
  },
};

let observer2: Observer<string> = {
  update(data: string) {
    console.log("hello ", data);
  },
};

subject.subscribe(observer);
subject.subscribe(observer2);
subject.notify("Deekshith");

const commandHistory = new CommandHistory();

let count = 0;

let counter: Command = {
  execute() {
    count++;
  },

  undo() {
    count--;
  },
};
let double: Command = {
  execute() {
    count *= 2;
  },

  undo() {
    count = Math.floor(count / 2);
  },
};
let square: Command = {
  execute() {
    count **= 2;
  },

  undo() {
    count = Math.floor(Math.sqrt(count));
  },
};

commandHistory.executeCommand(counter);
commandHistory.executeCommand(counter);
console.log(count);
commandHistory.executeCommand(square);
console.log(count);
commandHistory.undo();
console.log(count);
commandHistory.redo();
console.log(count);
commandHistory.executeCommand(square);
console.log(count);

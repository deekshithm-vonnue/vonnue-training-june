class Subject {
    observers;
    constructor() {
        this.observers = [];
    }
    subscribe(observer) {
        this.observers.push(observer);
        return () => { };
    }
    notify(data) {
        this.observers.forEach((observer) => observer.update(data));
    }
}
class CommandHistory {
    history;
    redoStack;
    constructor() {
        this.history = [];
        this.redoStack = [];
    }
    executeCommand(command) {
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
const subject = new Subject();
let observer = {
    update(data) {
        console.log(data);
    },
};
let observer2 = {
    update(data) {
        console.log("hello ", data);
    },
};
subject.subscribe(observer);
subject.subscribe(observer2);
subject.notify("Deekshith");
const commandHistory = new CommandHistory();
let count = 0;
let counter = {
    execute() {
        count++;
    },
    undo() {
        count--;
    },
};
let double = {
    execute() {
        count *= 2;
    },
    undo() {
        count = Math.floor(count / 2);
    },
};
let square = {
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
export {};
//# sourceMappingURL=pattern.js.map
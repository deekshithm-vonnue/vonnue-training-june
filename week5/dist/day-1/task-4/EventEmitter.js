"use strict";
class EventEmitter {
    events = {};
    constructor() {
        this.events = {};
    }
    on(event, listener) {
        if (event === "*") {
            Object.keys(this.events).forEach((existingEvent) => {
                this.on(existingEvent, listener);
            });
            return;
        }
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
    }
    emit(event, ...args) {
        if (!this.events[event])
            return;
        this.events[event].forEach((listener) => listener(...args));
    }
    off(event, listener) {
        if (!this.events[event])
            return;
        this.events[event] = this.events[event].filter((l) => l !== listener);
    }
    once(event, listener) {
        const wrapper = (...args) => {
            this.off(event, wrapper);
            listener(...args);
        };
        this.on(event, wrapper);
    }
}
//Test
const emitter = new EventEmitter();
function consoling(value) {
    console.log(value);
}
emitter.on("print", consoling);
emitter.emit("print", "Deekshith");

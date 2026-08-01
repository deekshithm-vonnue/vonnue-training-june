// type AnyListerner = (...args: unknown[]) => void;
export {};
// interface Events {
//   [key: string]: AnyListerner[];
// }
// class EventEmitter {
//   events: Events = {};
//   constructor() {
//     this.events = {};
//   }
//   on(event: string, listener: AnyListerner): void {
//     if (event === "*") {
//       Object.keys(this.events).forEach((existingEvent) => {
//         this.on(existingEvent, listener);
//       });
//       return;
//     }
//     if (!this.events[event]) {
//       this.events[event] = [];
//     }
//     this.events[event].push(listener);
//   }
//   emit(event: string, ...args: unknown[]): void {
//     if (!this.events[event]) return;
//     this.events[event].forEach((listener) => listener(...args));
//   }
//   off(event: string, listener: AnyListerner): void {
//     if (!this.events[event]) return;
//     this.events[event] = this.events[event].filter((l) => l !== listener);
//   }
//   once(event: string, listener: AnyListerner): void {
//     const wrapper = (...args: unknown[]) => {
//       this.off(event, wrapper);
//       listener(...args);
//     };
//     this.on(event, wrapper);
//   }
// }
// //Test
// const emitter = new EventEmitter();
// function consoling(value: unknown): void {
//   console.log(value);
// }
// emitter.on("print", consoling);
// emitter.emit("print", "Deekshith");
//# sourceMappingURL=typedEventEmitter.js.map
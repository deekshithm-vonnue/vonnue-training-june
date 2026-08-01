declare global {
    interface Array<T> {
        sum: T extends number ? () => number : never;
    }
    interface Window {
        addState: Appstate;
    }
}
interface Appstate {
    User: string;
    loggedIn: Boolean;
}
export {};
//# sourceMappingURL=merging.d.ts.map
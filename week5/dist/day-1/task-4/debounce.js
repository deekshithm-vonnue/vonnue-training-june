"use strict";
function debounce(func, delay = 100) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}
//Testing
function prints() {
    console.log("hello");
}
const debouncePrinting = debounce(prints, 1000);
debouncePrinting();

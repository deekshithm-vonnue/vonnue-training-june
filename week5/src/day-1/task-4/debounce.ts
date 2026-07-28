function debounce(func: Function, delay: number = 100) {
  let timeout: number;
  return function (this: void, ...args: Array<unknown>) {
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

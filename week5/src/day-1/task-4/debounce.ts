function debounce(func: Function, delay: number = 100) {
  let timeout: ReturnType<typeof setTimeout>;
  return function (this: void, ...args: Array<unknown>) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

//Testing
function prints(): void {
  console.log("hello");
}

const debouncePrinting = debounce(prints, 1000);
debouncePrinting();

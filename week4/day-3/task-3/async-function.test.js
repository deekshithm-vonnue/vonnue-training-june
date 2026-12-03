const asynFunction = require("./async-function");

global.fetch = jest.fn();
jest.useFakeTimers();

describe("testing fetchJSON", () => {
  let fetchSpy;
  const mockData = { id: 1, name: "Deekshith" };
  beforeEach(() => {
    fetchSpy = jest.spyOn(global, `fetch`);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("should mock fetch with a success", async () => {
    fetchSpy.mockResolvedValue({
      ok: true,
      json: async () => mockData,
    });

    const data = await asynFunction.fetchJSON("/users");
    expect(data).toEqual(mockData);
  });

  test("should mock fetch with a error", async () => {
    fetchSpy.mockResolvedValue({
      ok: false,
      json: async () => mockData,
    });
    await expect(asynFunction.fetchJSON("/users")).rejects.toThrow(
      "http error",
    );
  });
});

describe("testing debounce", () => {
  test("executing debounce once", () => {
    const func = jest.fn(() => console.log("hello"));
    const debounceFunc = asynFunction.debounce(func);

    for (let i = 0; i < 10; i++) {
      debounceFunc();
    }
    jest.runAllTimers();

    expect(func).toHaveBeenCalledTimes(1);
  });
});

describe("testing memorize", () => {
  let func;
  let memoizedAddFunction;
  beforeEach(() => {
    func = jest.fn((...args) => {
      return args.reduce((s, e) => {
        return (s += e);
      }, 0);
    });
    memoizedAddFunction = asynFunction.memorize(func);
  });

  test("executing for same input", () => {
    memoizedAddFunction(1, 2, 3);
    memoizedAddFunction(1, 2, 3);
    expect(func).toHaveBeenCalledTimes(1);
  });
  test("executing for different input", () => {
    memoizedAddFunction(1, 2, 4);
    memoizedAddFunction(1, 2, 5);
    expect(func).toHaveBeenCalledTimes(2);
  });
});

describe("testing abort", () => {
  test("timeout fires", async () => {
    let delay = 3000;
    let controller = new AbortController();
    let signal = controller.signal;
    let url = "https://jsonplaceholder.typicode.com/posts";
    let response =  asynFunction.fetchJSON(url, { signal: signal });
    setTimeout(() => {
      controller.abort();
    }, delay);
    jest.advanceTimersByTime(delay);
    await expect(response).rejects.toThrow("")
  });
});

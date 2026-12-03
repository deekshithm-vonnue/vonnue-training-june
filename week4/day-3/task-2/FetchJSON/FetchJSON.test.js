const fetchJSON = require("./FetchJSON");

global.fetch = jest.fn();
describe("fecthJSON", () => {
  let fetchSpy;

  beforeEach(() => {
    fetchSpy = jest.spyOn(global, `fetch`);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("Successfull return of data when the response is ok", async () => {
    const mockData = { data: "success" };

    fetchSpy.mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue(mockData),
    });

    const result = await fetchJSON(
      "https://jsonplaceholder.typicode.com/posts",
    );

    expect(fetchSpy).toHaveBeenCalledWith(
      "https://jsonplaceholder.typicode.com/posts",
    );
    expect(result).toEqual(mockData);
  });
  test("should throw an error when ok=false", async () => {
    fetchSpy.mockResolvedValue({
      ok: false,
    });

    await expect(
      fetchJSON("https://jsonplaceholder.typicode.com/posts"),
    ).rejects.toThrow("Not Found 404");
  });

  test("Throw an error when network fails", async () => {
    fetchSpy.mockRejectedValue(new Error("Network Error"));
    await expect(fetchJSON("https://example.com")).rejects.toThrow(
      "Network Error",
    );
  });
});

//implementationOnce()
test("Testing mock implementation", () => {
  const mockFn = jest
    .fn(() => "default")
    .mockImplementationOnce(() => "First call")
    .mockImplementationOnce(() => "Second call");

  const first = mockFn();
  const second = mockFn();
  const alwaysDefault = mockFn();
  expect(first).toBe("First call");
  expect(second).toBe("Second call");
  expect(alwaysDefault).toBe("default");
});

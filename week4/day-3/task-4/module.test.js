const darkMode = require("./darkmode");
const weatherRequest = require("./weather");
const fecthJSON = require("./fetchJSON");
const { beforeEach, after } = require("node:test");

jest.mock("./fetchJSON", () =>
  jest.fn().mockResolvedValue({ temperature: 34 }),
);
describe("Mock localStorage ", () => {
  beforeEach(() => {
    document.body.innerHTML = "<div id=app></div>";
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });
  const localStorageMock = jest
    .spyOn(Storage.prototype, "getItem")
    .mockImplementation((data) => {
      if (data == "data-theme") return "dark";
    });

  test("should reads dark mode preference on init", () => {
    darkMode();
    expect(localStorageMock).toHaveBeenCalledWith("data-theme");
  });
});

describe("mocking weather api", () => {
  beforeEach(() => {
    document.body.innerHTML = "<div id=app></div>";
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });
  test("should fetch data ", async () => {
    await weatherRequest();
    expect(fecthJSON).toHaveBeenCalledTimes(1);
  });
});

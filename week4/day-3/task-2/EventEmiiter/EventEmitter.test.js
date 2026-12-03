const EventEmitter = require("./EventEmitter");

const eventEmitter = new EventEmitter();
const mockListener = jest.fn((...args) => {
  console.log(...args);
});

test("EventEmiiter", () => {
  eventEmitter.on("userAdd", mockListener);
  eventEmitter.emit("userAdd", "user added succesfully");

  expect(mockListener.mock.calls).toHaveLength(1);
  expect(mockListener.mock.calls[0][0]).toBe("user added succesfully");
  expect(mockListener).toHaveBeenCalledWith("user added succesfully");
});

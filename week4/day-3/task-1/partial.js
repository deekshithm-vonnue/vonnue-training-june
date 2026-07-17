
function partial(fn, ...presetAgrs) {
  return function (...agrs) {
    return fn(...presetAgrs, ...agrs);
  };
}

module.exports = partial;
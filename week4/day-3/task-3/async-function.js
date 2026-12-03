class HttpError extends Error {
  constructor(message) {
    super(message);
  }
}
async function fetchJSON(url,options={}) {
  try {
    let response = await fetch(url,options);
    if (!response.ok) {
      throw new HttpError("http error");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    return Promise.reject(error);
  }
}

function debounce(func, delay = 100) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

function memorize(func) {
  const cache = {};
  return (...args) => {
    console.log(cache);
    let strKey = args.join(",");
    if (!cache[strKey]) {
      console.log("adding tp cache");
      cache[strKey] = func.apply(this, args);
    }
    console.log("fecthing from cache!");
    return cache[strKey];
  };
}

module.exports = { fetchJSON, debounce, memorize };

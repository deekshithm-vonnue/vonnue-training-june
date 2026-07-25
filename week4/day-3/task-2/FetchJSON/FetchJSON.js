//function fetchJSON
class HttpError extends Error {
  constructor(message) {
    super(message);
  }
}
async function fetchJSON(url) {
  try {
    let response = await fetch(url);
    if (!response.ok) {
      throw new HttpError("Not Found 404");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

module.exports = fetchJSON;

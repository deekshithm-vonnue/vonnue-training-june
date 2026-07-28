"use strict";
async function fetchJSON(url, options = {}) {
    try {
        let response = await fetch(url, options);
        if (!response.ok) {
            throw new Error("http error");
        }
        const data = await response.json();
        return data;
    }
    catch (error) {
        return Promise.reject(error);
    }
}
//Test
fetchJSON("https://jsonplaceholder.typicode.com/posts").then((res) => {
    console.log(res);
});

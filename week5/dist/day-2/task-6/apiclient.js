"use strict";
async function fetchJSON(url, option = {}) {
    try {
        const response = await fetch(url, option);
        if (!response.ok) {
            throw new Error("403: forbidden");
        }
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.log("hello");
        return Promise.reject(error);
    }
}
class ApiClient {
    #baseUrl;
    constructor(baseUrl) {
        this.#baseUrl = baseUrl;
    }
    async requestInterceptor(path, option) {
        let currentUrl = this.#baseUrl + path;
        let result = await fetchJSON(currentUrl, option);
        return this.responseInterceptor(result);
    }
    async responseInterceptor(response) {
        return response;
    }
    async get(path) {
        let option = { method: "GET" };
        return this.requestInterceptor(path, option);
    }
    async post(path, body) {
        let option = {
            method: "POST",
            headers: {
                "Content-tyoe": "application/json; charset=UTF-8",
            },
            body: JSON.stringify(body),
        };
        console.log("response from Post request");
        return this.requestInterceptor(path, option);
    }
    async put(path, body) {
        let option = {
            method: "PUT",
            headers: {
                "Content-tyoe": "application/json; charset=UTF-8",
            },
            body: JSON.stringify(body),
        };
        console.log("response from Put request");
        return this.requestInterceptor(path, option);
    }
    async delete(path) {
        let option = {
            method: "DELETE",
        };
        return this.requestInterceptor(path, option);
    }
}
// <-------------------------------------------------Test--------------------------------------------------------->
const MockApiClient = new ApiClient("https://jsonplaceholder.typicode.com");
let body1 = {
    userId: 101,
    id: 101,
    title: "The boys",
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
};
let body2 = {
    userId: 101,
    id: 2,
    title: "The little corn",
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
};
MockApiClient.get("/posts/1").then((res) => {
    console.log("response from get request");
    console.log(res);
});
MockApiClient.delete("/posts/1").then((res) => {
    console.log("response from delete request");
    console.log(res);
});
MockApiClient.post("/posts", body1).then((res) => {
    console.log("response from post request");
    console.log(res);
});
MockApiClient.put("/posts/10", body2).then((res) => {
    console.log("response from put request");
    console.log(res);
});

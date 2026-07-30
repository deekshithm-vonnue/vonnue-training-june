"use strict";
function handleResponse(response) {
    if (response.success) {
        console.log("successfully fetched");
        console.log(response.data);
    }
    else {
        console.log(response.error);
    }
}
let _users = [];
function viewResponse(state) {
    let html;
    switch (state.status) {
        case "idle":
            html = "<span>idle</span>";
            break;
        case "loading":
            html = "<div class=spinner></div>";
            break;
        case "success":
            html = `<div>${JSON.stringify(state.data)}</div>`;
            break;
        case "error":
            html = `<div>${state.error}</div`;
            break;
        default:
            const _exhaustiveCheck = state;
            return _exhaustiveCheck;
    }
    return html;
}
// <---------------------------------------------------------------------------Test------------------------------------------------------->
//Testing handleResponse
let data1 = {
    id: "1",
    name: "Deekshith",
    email: "deekshith7208@gmail.com",
    password: "dkfhjsjkhas",
};
let response1 = { success: true, data: data1 };
handleResponse(response1);
let response2 = {
    success: false,
    error: "fecth failed",
    statusCode: 403,
};
handleResponse(response2);
let data2 = {
    id: "2",
    name: "Rida",
    email: "agjsjfs@gmail.com",
    password: "dkskghbfj",
};
_users.push(data2);
//Testing LoadingState
let state1 = {
    status: "idle",
};
let state2 = {
    status: "loading",
};
let state3 = {
    status: "success",
    data: _users,
};
let state4 = {
    status: "error",
    error: new Error("Fetch failed"),
};
console.log(viewResponse(state1));
console.log(viewResponse(state2));
console.log(viewResponse(state3));
console.log(viewResponse(state4));

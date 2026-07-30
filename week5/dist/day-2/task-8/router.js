//Global routes state
export const routes = [];
//Navigation to each path
export const navigateTo = (path, params) => {
    let route = routes.find((route) => route.path == path);
    let element;
    if (route) {
        if (params)
            element = route.component(params);
        else
            element = route.component();
        console.log(element);
    }
};
//Registering routes
export const register = (path, component) => {
    routes.push({ path, component });
};
// <----------------------------------Test--------------------------------------------->
function render(params) {
    const containerElement = document.createElement("div");
    containerElement.textContent = "hello " + params?.name;
    return containerElement;
}
register("/", render);
let params = {
    name: "deekshith",
};
navigateTo("/", params);

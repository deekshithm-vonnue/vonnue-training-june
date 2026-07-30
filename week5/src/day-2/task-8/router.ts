type Route = {
  path: string;
  component: (params?: Record<string, string>) => HTMLElement;
};
//Global routes state

export const routes: Route[] = [];

//Navigation to each path

export const navigateTo = (
  path: string,
  params?: Record<string, string>,
): void => {
  let route = routes.find((route) => route.path == path);
  let element: HTMLElement;
  if (route) {
    if (params) element = route.component(params);
    else element = route.component();
    console.log(element);
  }
};

//Registering routes
export const register = (
  path: string,
  component: (params?: Record<string, string>) => HTMLElement,
) => {
  routes.push({ path, component });
};

// <----------------------------------Test--------------------------------------------->
//on runing document causes occur because of no html file attached 
function render(params?: Record<string, string>): HTMLElement {
  const containerElement = document.createElement("div");
  containerElement.textContent = "hello " + params?.name;
  return containerElement;
}
register("/", render);

let params = {
  name: "deekshith",
};

navigateTo("/",params)
//intial variables

const API_URL = "https://api.github.com/users/";
let fetchBtn = document.getElementById("fetch");
let controller;
//fetch API

async function fetchAbout(endpoint) {
  console.log(`${API_URL}${endpoint}`);
  try {
    if (controller) controller.abort();

    controller = new AbortController();

    const resposeProfile = await fetch(`${API_URL}${endpoint}`, {
      signal: controller.signal,
    });
    // console.log(resposeProfile);
    if (!resposeProfile.ok) {
      //  throw new Error(`response status122: ${resposeProfile.status}`);

      if (resposeProfile.status === 404) throw new Error("User not found");
      else if (resposeProfile.status === 403 || resposeProfile == 429)
        throw new Error("rate limited");
    }
    const data = await resposeProfile.json();
    renderProfile(data);

    const responseRepo = await fetch(`${API_URL}${endpoint}/repos`);
    if (!responseRepo.ok) {
      throw new Error(`response status: ${responseRepo.status}`);
    }
    const repoData = await responseRepo.json();
    console.log(repoData);
    renderRepo(repoData);
  } catch (error) {
    if ((error.name = "AbortError")) {
      console.log("stopped");
    }
  }
}

// Fetch button listener

fetchBtn.addEventListener("click", (event) => {
  let fieldValue = document.getElementById("field").value;
  console.log(fieldValue);
  if (fieldValue !== "") {
    fetchAbout(fieldValue);

    //To run abort call the same function
    //fetchAbout(fieldValue);
  }
});
// fetchAbout("Hoping");

//rendering profile

function renderProfile(data) {
  let img = document.getElementById("user-image");
  let username = document.getElementById("username");
  let name = document.getElementById("name");
  let bio = document.getElementById("bio");
  let followers = document.getElementById("followers");
  let following = document.getElementById("following");
  let location = document.getElementById("location");

  console.log(data.avatar_url);
  img.src = data.avatar_url;
  username.textContent = data.login;
  name.textContent = data.name;
  bio.textContent = data.bio;
  followers.textContent = data.followers;
  following.textContent = data.following;
  location.textContent = data.location;
}

//rendering repo
function renderRepo(data) {
  let list = document.getElementById("list");
  list.innerHTML = "";
  let topRepo = data
    .filter((data) => !data.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);
  topRepo.forEach((repo) => {
    let item = document.createElement("li");
    let title = document.createElement("h3");
    let desc = document.createElement("p");
    let container = document.createElement("div");
    let language = document.createElement("span");
    let stars = document.createElement("span");

    container.classList.add("lang-container");

    title.textContent = repo.name;
    desc.textContent = repo.description;
    language.textContent = repo.language;
    stars.textContent = repo.stargazers_count;

    container.append(language, stars);
    item.append(title, desc, container);
    list.appendChild(item);
  });
}

export function searching() {
  const debounce = (mainFunction, delay) => {
    let timer;

    return function (...args) {
      clearTimeout(timer);

      timer = setTimeout(() => {
        mainFunction(...args);
      }, delay);
    };
  };

  //Not found Result div
  let articles = document.querySelectorAll("article");
  console.log(articles);
  const noResult = document.createElement("div");
  noResult.setAttribute("id", "notfound");
  const newContent = document.createTextNode("No results found");
  noResult.appendChild(newContent);
  let newUrl;
  //live search
  function livesearch(searchValue = null) {
    console.log(document.getElementById("searchbox"));
    if (searchValue !== null) {
      document.getElementById("searchbox").value = searchValue;
    }
    let searchQuery = document.getElementById("searchbox").value;
    newUrl = new URL(
      `/week3/day-4/task-8/service.html?search=${searchQuery}`,
      window.location.href,
    );
    // console.log(newUrl);

    //console.log(window.history.length);
    //console.log(window.history);

    let flag = 0;
    for (let i = 0; i < articles.length; i++) {
      let text = articles[i].innerHTML;
      text = text.replace(/(<span class="highlight">|<\/span>)/gim, "");
      articles[i].innerHTML = text;
      if (
        articles[i].textContent
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      ) {
        articles[i].style.display = "revert";
        const regex = new RegExp(searchQuery, "gi");
        let newText = text.replace(regex, '<span class="highlight">$&</span>');

        if (searchQuery !== "") {
          articles[i].innerHTML = newText;
          text.replace(/(<span class="highlight">|<\/span>)/gim, "");
        }
        flag = 1;
      } else {
        articles[i].style.display = "none";
      }
    }

    if (flag == 0) {
      document.getElementsByTagName("header")[0].appendChild(noResult);
    } else {
      noResult.remove();
    }
  }
  let searchInput = document.getElementById("searchbox");

  searchInput.addEventListener(
    "keyup",
    debounce(() => {
      livesearch();
      history.pushState(
        { q: document.getElementById("searchbox").value },
        null,
        newUrl,
      );
    }, 1000),
  );

  //clear buttton

  const BUTTONOBJ = document.getElementById("clear");

  BUTTONOBJ.addEventListener("click", () => {
    document.getElementById("searchbox").value = "";
    livesearch();
  });

  window.addEventListener("load", () => {
    reload();
  });

  function reload() {
    const params = new URLSearchParams(window.location.search);
    let searchValue;

    searchValue = params.get("search");
    // console.log(searchValue);
    livesearch(searchValue);
  }

  window.addEventListener("popstate", (event) => {
    if (event.state.q !== null) {
      livesearch(event.state.q);
    } else {
      livesearch();
    }
  });
}

export function fecthing() {}

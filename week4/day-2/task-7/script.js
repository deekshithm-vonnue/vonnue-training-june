class OfflineDB {
  constructor(dbName, version = 1) {
    this.dbName = dbName;
    this.version = version;
    this.db = null;
  }

  async init(stores) {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        stores.forEach((store) => {
          if (!db.objectStoreNames.contains(store.name)) {
            const objectStore = db.createObjectStore(store.name, {
              keyPath: store.keyPath || "id",
              autoIncrement: store.autoIncrement || false,
            });

            if (store.indexes) {
              store.indexes.forEach((index) => {
                objectStore.createIndex(index.name, index.keyPath, {
                  unique: index.unique || false,
                });
              });
            }
          }
        });
      };
    });
  }

  async add(storeName, data) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, "readwrite");
      const store = transaction.objectStore(storeName);
      const request = store.add(data);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async update(storeName, data) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], "readwrite");
      const store = transaction.objectStore(storeName);
      const request = store.put(data);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async get(storeName, key) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], "readonly");
      const store = transaction.objectStore(storeName);
      const request = store.get(key);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getAll(storeName) {
    return new Promise((resolve, reject) => {
      console.log(this.db);
      const transaction = this.db.transaction([storeName], "readonly");
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async delete(storeName, key) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], "readwrite");
      const store = transaction.objectStore(storeName);
      const request = store.delete(key);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async query(storeName, indexName, value) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], "readonly");
      const store = transaction.objectStore(storeName);
      const index = store.index(indexName);
      const request = index.getAll(value);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
}
const db = new OfflineDB("myApp", 1);

const tododb = new OfflineDB("todoDb", 1);
tododb
  .init([
    {
      name: "todos",
      keyPath: "id",
      index: [{ name: "state", keyPath: "state" }],
    },
  ])
  .then(() => {
    loadState();
  });

const columns = document.querySelectorAll(".task-columns");

function addDragEvents(task) {
  task.addEventListener("dragstart", (event) => {
    task.id = "dragged-task";
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("task", task.id);
  });

  task.addEventListener("dragend", () => {
    task.removeAttribute("id");
    saveState();
  });
}

document.querySelectorAll(".task").forEach(addDragEvents);

columns.forEach((column) => {
  column.addEventListener("dragover", (event) => {
    event.preventDefault();
  });
});

columns.forEach((column) => {
  column.addEventListener("drop", (event) => {
    event.preventDefault();

    const draggedTask = document.getElementById("dragged-task");
    column.querySelector(".tasks").appendChild(draggedTask);

    column.classList.remove("dragged-enter");
    saveState();
  });
});

columns.forEach((column) => {
  column.addEventListener("dragenter", () => {
    column.classList.add("dragged-enter");
  });
});

columns.forEach((column) => {
  column.addEventListener("dragleave", () => {
    column.classList.remove("dragged-enter");
  });
});

function createList(content) {
  const task = document.createElement("li");
  task.className = "task";
  task.draggable = true;
  task.innerHTML = `
    ${content}
    <button onclick="deleted(event)">𝌕</button>
  `;
  task.tabIndex = 0;
  addDragEvents(task);
  return task;
}

document.querySelectorAll(".add").forEach((button) => {
  button.addEventListener("click", () => {
    const column = button.closest(".task-columns");
    const input = column.querySelector("input");

    if (input.value.trim() === "") return;

    column.querySelector(".tasks").appendChild(createList(input.value));

    input.value = "";
    saveState();
  });
});

function deleted(event) {
  event.target.closest(".task").remove();
  saveState();
}

function saveState() {
  const state = Array.from(columns).map((column) =>
    Array.from(column.querySelectorAll(".task")).map((task) =>
      task.childNodes[0].textContent.trim(),
    ),
  );
  tododb.update("todos", { id: "state", val: state });
  localStorage.setItem("state", JSON.stringify(state));
}

async function loadState() {
  //const saved = localStorage.getItem("state");
  const states = await tododb.getAll("todos");
  console.log(states[0].val);
  if (!states) return;

  // const state = JSON.parse(saved);
  const state = states[0].val;
  columns.forEach((column, index) => {
    const list = column.querySelector(".tasks");
    list.innerHTML = "";

    state[index].forEach((content) => {
      list.appendChild(createList(content));
    });
  });
}

let selectedTask = null;
let currentColumn = 0;

document.addEventListener("keydown", (event) => {
  if (!document.activeElement.classList.contains("task")) return;
  const task = document.activeElement;
  if (event.code === "Space") {
    event.preventDefault();
    if (selectedTask === null) {
      selectedTask = task;
      currentColumn = Array.from(columns).indexOf(
        task.closest(".task-columns"),
      );
      task.classList.add("selected");
      columns[currentColumn].classList.add("dragged-enter");
      return;
    }
    columns[currentColumn].querySelector(".tasks").appendChild(selectedTask);

    columns[currentColumn].classList.remove("dragged-enter");
    selectedTask.classList.remove("selected");

    selectedTask.focus();

    selectedTask = null;
    saveState();
    return;
  }
  if (event.code === "ArrowRight") {
    event.preventDefault();
    columns[currentColumn].classList.remove("dragged-enter");
    currentColumn = (currentColumn + 1) % columns.length;
    columns[currentColumn].classList.add("dragged-enter");
  }

  if (event.code === "ArrowLeft") {
    event.preventDefault();
    columns[currentColumn].classList.remove("dragged-enter");
    currentColumn = (currentColumn - 1 + columns.length) % columns.length;
    columns[currentColumn].classList.add("dragged-enter");
  }
});

//sync
function syncMech() {
  tododb.getAll("todos").then((res) => {
    console.log(res);
    fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      body: JSON.stringify(res),
    })
      .then((Response) => console.log("succesfull"))
      .catch(() => console.log("error"));
  });
}
window.addEventListener("online", () => syncMech());

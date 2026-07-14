//Demonstrating localStorage
let name = document.getElementById("name");
if (!localStorage.getItem("name")) localStorage.setItem("name", "deekshith");
else {
  name.textContent = localStorage.getItem("name");
}

//Demonstrating sessionStorage
let page = document.getElementById("page");
//sessionStorage.setItem("page","Vonnue");
page.textContent = sessionStorage.getItem("page");

//Building storage Manger
const storageManger = {
  get: function (key) {
    const itemStr = localStorage.getItem(key);

    if (!itemStr) return null;

    const item = JSON.parse(itemStr);
    const now = Date.now();
    console.log(item.expiry);
    console.log(now);
    if (now > item.expiry) {
      localStorage.removeItem(key);
      return null;
    }
    return item.value;
  },
  set: function (key, value, ttl) {
    const now = Date.now();

    const item = {
      value: value,
      expiry: now + ttl,
    };

    localStorage.setItem(key, JSON.stringify(item));
  },

  delete: function (key) {
    localStorage.removeItem(key);
  },

  clear: function () {
    localStorage.clear();
  },
};

storageManger.set("Age", "30", 120);
console.log(storageManger.get("Age"));
//storageManger.clear();
//storageManger.delete("Age");
console.log(storageManger.get("Age"));

storageManger.set("friend", "rida", 1);
console.log(storageManger.get("friend"));

// indexedDB

const indexedDB = window.indexedDB;

if (!indexedDB) {
  console.log("IndexedDB could not be found  in this brower.");
}

const request = indexedDB.open("carDB", 1);

request.onupgradeneeded = function () {
  
  const db = request.result;


  const store = db.createObjectStore("cars", { keyPath: "id" });


  store.createIndex("cars_colour", ["colour"], { unique: false });


  store.createIndex("colour_and_make", ["colour", "make"], {
    unique: false,
  });
  console.log(store);
};

request.onsuccess = function () {
  console.log("Database opened successfully");

  const db = request.result;

  const transaction = db.transaction("cars", "readwrite");

  const store = transaction.objectStore("cars");
  const colourIndex = store.index("cars_colour");
  const makeModuleIndex = store.index("colour_and_make");

  store.put({ id: 1, colour: "Red", make: "Toyota" });
  store.put({ id: 2, colour: "Red", make: "Kia" });
  store.put({ id: 3, colour: "Blue", make: "Honda" });
  store.put({ id: 4, colour: "Silver", make: "Subaru" });

  const idQuery = store.get(4);
  const colourQuery = colourIndex.getAll(["Red"]);
  const colourMakeQuery = makeModuleIndex.get(["Blue", "Honda"]);
  idQuery.onsuccess = function () {
    console.log("idQuery", idQuery.result);
  };
  colourQuery.onsuccess = function () {
    console.log("colourQuery", colourQuery.result);
  };
  colourMakeQuery.onsuccess = function () {
    console.log("colourMakeQuery", colourMakeQuery.result);
  };

  transaction.oncomplete = function () {
    db.close();
  };
};

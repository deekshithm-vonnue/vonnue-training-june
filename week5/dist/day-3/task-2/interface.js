class Documents {
    document;
    constructor(document) {
        this.document = document;
    }
    print() {
        console.log("Name: " + this.document.name);
        console.log("rollNo: " + this.document.rollNo);
        console.log("mark: " + this.document.mark);
        console.log("result:" + this.validate());
    }
    getDisplayName() {
        return this.document.name;
    }
    validate() {
        if (this.document.mark > 40) {
            return "pass";
        }
        return "fail";
    }
    toJSON() {
        return JSON.stringify(this.document);
    }
    fromJSON(data) {
        let obj = JSON.parse(data);
        this.document = obj;
        return this;
    }
}
let plainObj = {
    toJSON() {
        return JSON.stringify(obj);
    },
    fromJSON(data) {
        let obj = JSON.parse(data);
        return this;
    }
};
// <-------------------------------------------------------------Test----------------------------->
let obj = {
    name: "Rida",
    rollNo: 50,
    mark: 45,
};
const documents = new Documents(obj);
documents.print();
console.log("------------");
console.log("Display name: " + documents.getDisplayName());
console.log("------------");
let obj2 = JSON.stringify({
    "name": "Rida",
    "rollNo": 50,
    "mark": 15,
});
documents.fromJSON(obj2);
console.log(documents.toJSON());
console.log("------plain object------");
console.log(plainObj.toJSON());
export {};
//# sourceMappingURL=interface.js.map
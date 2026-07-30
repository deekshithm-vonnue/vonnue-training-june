interface Serializable {
  toJSON(): string;
  fromJSON(data: string): this;
}

interface Printable {
  print(): void;
  getDisplayName(): string;
}

interface Vadidatable {
  validate(): ValidationResult;
}

type ValidationResult = "pass" | "fail";

interface DocumentObj {
  name: string;
  rollNo: number;
  mark: number;
}
class Documents implements Printable, Vadidatable, Serializable {
  constructor(private document: DocumentObj) {}
  print(): void {
    console.log("Name: " + this.document.name);
    console.log("rollNo: " + this.document.rollNo);
    console.log("mark: " + this.document.mark);
    console.log("result:" + this.validate());
  }

  getDisplayName(): string {
    return this.document.name;
  }

  validate(): ValidationResult {
    if (this.document.mark > 40) {
      return "pass";
    }
    return "fail";
  }

  toJSON(): string {
    return JSON.stringify(this.document);
  }
  fromJSON(data: string): this {
    let obj: DocumentObj = JSON.parse(data);
    this.document = obj;
    return this;
  }
}
let plainObj: Serializable={
     toJSON(): string {
    return JSON.stringify(obj);
  },
  fromJSON(data: string) {
    let obj: DocumentObj = JSON.parse(data);
    return this;
  }
}
// <-------------------------------------------------------------Test----------------------------->
let obj: DocumentObj = {
  name: "Rida",
  rollNo: 50,
  mark: 45,
};
const documents = new Documents(obj);
documents.print();
console.log("------------");
console.log("Display name: " + documents.getDisplayName());
console.log("------------");
let obj2=JSON.stringify({
      "name": "Rida",
  "rollNo": 50,
  "mark": 15,
})
documents.fromJSON(obj2)
console.log(documents.toJSON());

console.log("------plain object------");
console.log(plainObj.toJSON())
/// Creating  user object using function
function createUser({ name, email, role = "viewer", createdAt = Date.now() }) {
  const emailRegex = /^[a-zA-Z0-9_.+\-]+[\x40][a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
  if (!name || name.trim() === "") throw new Error("Enter a Name");
  if (!emailRegex.test(email)) throw new Error("Enter a valid Email");

  return Object.freeze({
    id: crypto.randomUUID(),
    name: name,
    role: role,
    createdAt: createdAt,
  });
}
let user = createUser({ name: "deekshith", email: "deekshith123@gmail.com" });
console.log(user);

//Building a query
class QueryBuilder {
  constructor(url) {
    this.url = url;
    this.params = new URLSearchParams();
  }

  from(table) {
    this.params.set("table", table);
    return this;
  }
  where(condition) {
    this.params.set("condition", condition);
    return this;
  }

  select(...fields) {
    fields.forEach((field) => {
      this.params.set("field", field);
    });
    return this;
  }

  limit(n) {
    this.params.set("limit", n);
    return this;
  }

  build() {
    return `${this.url}?${this.params.toString()}`;
  }
}

const queryBuild = new QueryBuilder("https://example.com/");
let query = queryBuild
  .from("employee")
  .where("salary>50,000")
  .select("firstName", "lastName")
  .limit(10)
  .build();
console.log(query);

//Creating notification object using a function
function createNotification({ type, message, duration, dismissible }) {
  return {
    type,
    message,
    duration,
    dismissible,
    show() {
      console.log(`${this.type}: ${this.message}`);
      if (this.dismissible) {
        setTimeout(() => console.log(`Notification hidden`), this.duration);
      }
    },
  };
}

createNotification({
  type: "send",
  message: "hello world",
  duration: 1000,
  dismissible: true,
}).show();

//Fixing The QueryBuilder

class SQLQueryBuilder {
  constructor() {
    this.query = {
      select: ["*"],
      from: "",
      where: [],
      limit: null,
    };
  }

  select(columns) {
    this.query.select = Array.isArray(columns) ? columns : [columns];
    return this;
  }

  from(table) {
    this.query.from = table;
    return this;
  }

  where(condition) {
    this.query.where.push(condition);
    return this;
  }

  limit(count) {
    this.query.limit = count;
    return this;
  }

  build() {
    let sql = `SELECT ${this.query.select.join(", ")} FROM ${this.query.from}`;

    if (this.query.where.length) {
      sql += ` WHERE ${this.query.where.join(" AND ")}`;
    }

    if (this.query.limit !== null) {
      sql += ` LIMIT ${this.query.limit}`;
    }

    return sql;
  }
}
const queryBuilder = new SQLQueryBuilder();
console.log(
  queryBuilder
    .from("Employee")
    .where("salaray > 50000")
    .select(["name", "age"])
    .limit(10)
    .build(),
);

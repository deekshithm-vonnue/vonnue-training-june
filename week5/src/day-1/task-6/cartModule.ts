interface CartItem {
  title: string;
  price: number;
  quantity: number;
}

interface Coupon {
  discount: number;
}
interface CartInterface {
  items: CartItem[];
  coupon: Coupon;
  addItem(item: CartItem): CartInterface;
  removeItem: (index: number) => CartInterface;
  updateQuantity: (index: number, quantity: number) => CartInterface;
  applyCoupon: (discount: Coupon) => CartInterface;
  getTotal: () => number;
}
class Cart implements CartInterface {
  items: CartItem[];
  coupon: Coupon;
  constructor(items: CartItem[] = [], coupon: Coupon = { discount: 0 }) {
    this.items = items;
    this.coupon = coupon;
  }

  addItem(item: CartItem): CartInterface {
    const items = [...this.items];
    const index = items.findIndex((i) => i.title === item.title);

    if (index !== -1) {
      items[index] = {
        ...items[index],
        quantity: items[index].quantity + 1,
      };
    } else {
      items.push(item);
    }

    return new Cart(items, this.coupon);
  }

  removeItem(index: number): CartInterface {
    return new Cart(
      this.items.filter((_, i) => i !== index),
      this.coupon,
    );
  }

  updateQuantity(index: number, quantity: number): CartInterface {
    const items = [...this.items];
    items[index] = { ...items[index], quantity };

    return new Cart(items, this.coupon);
  }

  applyCoupon(discount: Coupon): CartInterface {
    return new Cart(this.items, discount);
  }

  getTotal(): number {
    let total = 0;

    this.items.forEach((item) => {
      total += item.price * item.quantity;
    });
    total -= (total * this.coupon.discount) / 100;
    return total;
  }
}

type observersInterface = Array<(state: CartInterface) => void>;

class CartStore {
  observers: observersInterface;
  cart: CartInterface;
  history: CartInterface[];

  constructor() {
    this.cart = new Cart();
    this.history = [];
    this.observers = [];
  }

  addObserver(fn: (state: CartInterface) => void) {
    this.observers.push(fn);
  }

  notifyObservers() {
    this.observers.forEach((fn) => fn(this.cart));
  }

  update(cart: CartInterface) {
    this.history.push(this.cart);

    this.cart = cart;

    this.notifyObservers();
  }

  undo() {
    if (this.history.length === 0) return;
    const previous = this.history.pop();
    if (previous) this.cart = previous;

    localStorage.setItem("cart", JSON.stringify(this.cart));

    this.notifyObservers();
  }
}

const stores = new CartStore();

function render(cart: CartInterface): void {
  console.log(cart);
}

let item1: CartItem = {
  title: "apple",
  price: 200,
  quantity: 2,
};

let item2: CartItem = {
  title: "orange",
  price: 300,
  quantity: 3,
};

stores.addObserver(render);

stores.update(stores.cart.addItem(item1));
stores.update(stores.cart.addItem(item2));

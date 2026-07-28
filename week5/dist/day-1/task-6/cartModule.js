"use strict";
class Cart {
    items;
    coupon;
    constructor(items = [], coupon = { discount: 0 }) {
        this.items = items;
        this.coupon = coupon;
    }
    addItem(item) {
        const items = [...this.items];
        const index = items.findIndex((i) => i.title === item.title);
        if (index !== -1) {
            items[index] = {
                ...items[index],
                quantity: items[index].quantity + 1,
            };
        }
        else {
            items.push(item);
        }
        return new Cart(items, this.coupon);
    }
    removeItem(index) {
        return new Cart(this.items.filter((_, i) => i !== index), this.coupon);
    }
    updateQuantity(index, quantity) {
        const items = [...this.items];
        items[index] = { ...items[index], quantity };
        return new Cart(items, this.coupon);
    }
    applyCoupon(discount) {
        return new Cart(this.items, discount);
    }
    getTotal() {
        let total = 0;
        this.items.forEach((item) => {
            total += item.price * item.quantity;
        });
        total -= (total * this.coupon.discount) / 100;
        return total;
    }
}
class CartStore {
    observers;
    cart;
    history;
    constructor() {
        this.cart = new Cart();
        this.history = [];
        this.observers = [];
    }
    addObserver(fn) {
        this.observers.push(fn);
    }
    notifyObservers() {
        this.observers.forEach((fn) => fn(this.cart));
    }
    update(cart) {
        this.history.push(this.cart);
        this.cart = cart;
        this.notifyObservers();
    }
    undo() {
        if (this.history.length === 0)
            return;
        const previous = this.history.pop();
        if (previous)
            this.cart = previous;
        localStorage.setItem("cart", JSON.stringify(this.cart));
        this.notifyObservers();
    }
}
const stores = new CartStore();
function render(cart) {
    console.log(cart);
}
let item1 = {
    title: "apple",
    price: 200,
    quantity: 2,
};
let item2 = {
    title: "orange",
    price: 300,
    quantity: 3,
};
stores.addObserver(render);
stores.update(stores.cart.addItem(item1));
stores.update(stores.cart.addItem(item2));

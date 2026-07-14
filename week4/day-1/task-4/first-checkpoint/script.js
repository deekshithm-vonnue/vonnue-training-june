//Building Module pattern using a private variable
const CartModule = (function () {
  let items = [];
  return {
    addItem: function (item) {
      items.push(item);
    },

    removeItem: function (id) {
      items.filter((item) => item.id !== id);
    },

    updateQuantity: function (name, quantity) {
      items.forEach((item) => {
        if ((item.name = name)) {
          item.quantity = quantity;
        }
      });
    },

    getItem: () => {
      return [...items];
    },

    getTotal: () => {
      let total = 0;
      items.forEach((item) => {
        total += item.cost * item.quantity;
      });
      return total;
    },

    clear: () => {
      items = [];
    },
  };
})();

// Accesing function
CartModule.addItem({ id: 1, name: "shoes", quantity: 1, cost: 50000 });
CartModule.addItem({ id: 2, name: "mouse", quantity: 2, cost: 100 });

//Cannot accessing private variable
//cart.item.push({ id: 1, name: "shoes", quantity: 1, cost: 50000 });
console.log(CartModule.getItem());
console.log(CartModule.getTotal());
CartModule.clear();
console.log(CartModule.getItem());

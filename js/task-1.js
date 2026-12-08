const customer = {
  username: "Mango",
  balance: 24000,
  discount: 0.1,
  orders: ["Burger", "Pizza", "Salad"],
  // Изменить код ниже этой линии

  // 1. Возвращаем текущий баланс именно этого объекта customer через this.balance
  getBalance() {
    return this.balance;
  },

  // 2. Возвращаем текущую скидку через this.discount
  getDiscount() {
    return this.discount;
  },

  // 3. Обновляем свойство discount у текущего объекта на новое значение value
  setDiscount(value) {
    this.discount = value;
  },

  // 4. Возвращаем массив заказов текущего объекта через this.orders
  getOrders() {
    return this.orders;
  },

  // 5. Оформляем новый заказ:
  addOrder(cost, order) {
    // Вычитаем из текущего баланса (this.balance) стоимость заказа с учётом скидки (this.discount):
    // 5000 - 5000 * 0.15 = 4250; 24000 - 4250 = 19750
    this.balance -= cost - cost * this.discount;

    // Добавляем название нового заказа в массив this.orders
    this.orders.push(order);
  },
  // Изменить код выше этой линии
};

customer.setDiscount(0.15);
console.log(customer.getDiscount()); // 0.15

customer.addOrder(5000, "Steak");
console.log(customer.getBalance()); // 19750

console.log(customer.getOrders()); // ["Burger", "Pizza", "Salad", "Steak"]
const person = {
  id: 8,
  age: 35,
  name: 'Алексей',
  surname: 'Фролов',
  patronymic: 'Михайлович',
  photo: null,
};

const order = {
  id: 3,
  amount: 123000,
};

const { id: userId, name } = person;

const { id: orderId, amount } = order;

console.log(userId, orderId);
console.log(name, amount);

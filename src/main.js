const users = [
  { id: 1, age: 11, name: 'Руслан' },
  { id: 2, age: 28, name: 'Артем' },
  { id: 3, age: 34, name: 'Семен' },
  { id: 4, age: 41, name: 'Аня' },
  { id: 5, age: 5, name: 'Маша' },
  { id: 6, age: 9, name: 'Рома' },
  { id: 7, age: 87, name: 'Саша' },
  { id: 8, age: 52, name: 'Мария' },
];
const showUser = (users) => {
  for (const item of users) {
    if (item.age >= 18) {
      console.log(`(${item.id}) ${item.name} - возраст: (${item.age})`);
    }
  }
};
showUser(users);

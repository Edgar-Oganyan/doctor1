// const user = {
//   age: 10,
//   name: 'John',
//   password: '123456',
// };
//
// const list = ['капуста', 'морковь', 'молоко', 'мясо'];
//
// console.log(list.indexOf('молоко'));

const names = [
  { id: 67, name: 'Антон' },
  { id: 44, name: 'Максим' },
  { id: 93, name: 'Анатолий' },
  { id: 90, name: 'Александр' },
];

const printNames = (names) => {
  for (const item of names) {
    console.log(`(${item.id}) ${item.name} длина ${item.name.length}`);
    console.log('-'.repeat(item.name.length));
  }
};
printNames(names);

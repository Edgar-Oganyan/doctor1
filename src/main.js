// let counter = 1;
//
// let a = Math.round(Math.random() * 5 + 1);
// let b = Math.round(Math.random() * 5 + 1);
//
// while (a !== b) {
//   a = Math.round(Math.random() * 6);
//   b = Math.round(Math.random() * 6);
//   counter++;
// }
//
// console.log(`Попыток${counter} куб=${a} куб=${b}`);
// const duter = () => {
//   let i = 1;
//
//   let a = Math.floor(Math.random() * 6 + 1);
//   let b = Math.floor(Math.random() * 6 + 1);
//
//   while (a !== b) {
//     a = Math.floor(Math.random() * 6 + 1);
//     b = Math.floor(Math.random() * 6 + 1);
//     i++;
//   }
//
//   return {
//     dute1: a,
//     dure2: b,
//     counter: i,
//   };
// };
//
// console.log(duter());
const list = ['морковь', 'картошка', 'молоко', 'круассаны'];

for (let i = 0; i < list.length; i++) {
  const item = list[i];

  console.log(item);
}

for (const item of list) {
  console.log(item);
}

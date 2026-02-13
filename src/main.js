/* const logHello = (name = 'пользователь') => {
  console.log(`Hello ${name}!`);
};
logHello('Братан');
logHello('Саша');
logHello('Чувак');
logHello();
*/
const tomatoPrice = (kg, $ = 450) => {
  return kg * $;
};
console.log(tomatoPrice(1));
console.log(tomatoPrice(0.65));
console.log(tomatoPrice(3.289));

console.log(tomatoPrice(0, 50));
console.log(tomatoPrice(1, 22.5));
console.log(tomatoPrice(14.96, 21.0007));

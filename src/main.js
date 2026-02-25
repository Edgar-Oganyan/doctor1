export const roundValues = (numbers) => {
  let roundedCount = 0;

  for (let i = numbers.length - 1; i >= 0; i--) {
    if (numbers[i] > 0 && roundedCount <= 3) {
      numbers[i] = Math.round(numbers[i]);

      roundedCount++;
    }
  }

  return numbers;
};

const array = [];

for (let i = 0; i < 10; i++) {
  array.push(Math.random() * 100);
}

const start = new Date().getTime();
const x = roundValues(array);
const duration = Date.now() - start;

console.log(x);
console.log(`Выполнено: '' за: ${duration} ms`);

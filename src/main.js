export const roundValues = (numbers) => {
  const positiveIndex = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] >= 0) {
      positiveIndex.push(i);
    }
  }

  let roundedCount = 0;
  for (const item of positiveIndex) {
    if (roundedCount <= positiveIndex.length - 4) {
      numbers[item] = Math.round(numbers[item]);
      roundedCount++;
    }
  }
  return numbers;
};

const array = [];

for (let i = 0; i < 100_000_000; i++) {
  array.push(Math.random() * 100);
}

const start = new Date().getTime();
const x = roundValues(array);
const duration = Date.now() - start;

console.log(`Выполнено: '' за: ${duration} ms`);

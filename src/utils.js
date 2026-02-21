export const count0fPositiveAndNegative = (arr) => {
  let positive = 0;
  let negative = 0;

  for (const item of arr) {
    if (item >= 0) {
      positive++;
    } else {
      negative++;
    }
  }
  return { positive, negative };
};

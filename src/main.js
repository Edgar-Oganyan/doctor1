export const compareArrays = (a, b) => {
  if (a.length !== b.length) {
    return false;
  }

  for (let i = 0; i < a.length - 1; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
};

console.log(compareArrays([1], [1]));
console.log(compareArrays([1, 2, 3], [2, 1, 3]));
console.log(compareArrays([1, 2, 3], [1, 2]));

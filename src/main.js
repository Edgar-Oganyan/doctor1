const check = (a, b) => {
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[a.length - 1 - i]) {
      return false;
    }
  }
  return true;
};

console.log(check([1, 2, 3], [3, 2, 1]));
console.log(check([1], [3]));
console.log(check([], []));
console.log(check([1, 1, 1], [1, 1, 1]));
console.log(check([1, 7, 9, 2], [2, 9, 7, 1]));

console.log(check([1, 2, 1], [1, 1, 2]));
console.log(check([1, 2, 1], [1]));

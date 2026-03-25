const arr = [5, 8, 1, 3];
const shuffle = (src) => {
  const result = [];

  while (result.length < src.length) {
    const a = Math.floor(Math.random() * src.length);
    if (!result.includes(src[a])) {
      result.push(src[a]);
    }
  }
  return result;
};
console.log(shuffle(arr));

export const compareObjeck = (a, b) => {
  if (a.length !== b.length) {
    return false;
  }

  for (const key in a) {
    if (a[key] !== b[key]) {
      return false;
    }
  }
  return true;
};
const s = 'secret';
const a = { id: 1, key: s, length: 2 };
const bbb = { id: a.id, key: s, length: 2 };

console.log(compareObjeck(a, bbb));

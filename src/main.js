export const deduplicate = (str) => {
  let result = '';

  for (const item of str) {
    if (item !== result[result.length - 1]) {
      result += item;
    }
  }

  return result;
};
console.log(deduplicate('uuunbbeliaaaaveeabbbblllllee'));

const isPalindrome = (text) => {
  if (text.length < 5 || text.length > 5) {
    return null;
  }
  const first = text[0];
  const last = text[text.length - 1];
  const mid = text[1];
  const prelast = text[text.length - 2];

  const one = first === last;
  const two = mid === prelast;

  return one === two;
};

console.log(isPalindrome('топот'));
console.log(isPalindrome('кабак'));
console.log(isPalindrome('кабан'));
console.log(isPalindrome('ка12к'));

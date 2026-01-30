const text = "hELLO, world";

const start = text.charAt(0).toUpperCase();
const end = text.charAt(text.length - 1).toUpperCase();
const mid = text.slice(1, text.length-1).toLowerCase();

console.log(start + mid + end);
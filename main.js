let text = 'ab';
let limit = text.length * 5 - 1;

text = text.toUpperCase();

text = text.repeat(4);

if (text.length >= limit) {
    console.log('у вас длинный текст')
} else {
    console.log('у вас короткий текст')
}
debugger
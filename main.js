// const user ={
//     // key: value,
//     id: 1,
//     name: '',
//     email: '',
//     password: '',
//     address: '',
//     phone: '',
// }

// const plan = ['Мололоко', 'Картошка', 'Капуста'];
//
// const list = [
//     { id: 3, name: 'max' },
//     { id: 2, name: 'john' },
//     { id: 0, name: 'jake' },
//     { id: 1, name: 'alex' },
// ];



// let c = 0;
// c++;
// c++;
// c++;
//
// list[c].id--;
//
// console.log(plan[2].toUpperCase());
// console.log(list[2].name.toUpperCase());
// console.log(list[3].id === 0);

const list = [
    'Молоко',
    'Хлеб',
    'Картошка',
    'Капуста',
    'Сок',
]


list.push('Ветчина');
list.push('Помидоры');
list.push('Огурцы');

list.pop();

let res = 'ве';
let a = 'тч';
res += a;
a = 'ина';
res += a;

console.log(list.includes(res));

console.log(list[list.length - 1].length * 3);

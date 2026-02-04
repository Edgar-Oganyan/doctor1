const user ={
    id: 40,
    age: 2,
    name: 'Иван',
    address: 'ул. Ленина 105 Б',
    city: 'Москва'
};

if (user.age >= 18) {
    if (user.city === 'Москва') {
        if (user.address.includes('Ленина')) {
            user.address = 'ул. Кривая 109 Б';
        } else {
            user.city = 'Иваново';
            user.address = 'ул. Важная 5';
        }
    } else {
        if (user.address.includes('Капитолистов')) {
            user.city = 'Москва';
            user.address = 'Материалистов 3';
        } else {
            user.address = 'Центральная 2';
        }
    }
} else {
    if(user.age >= 16) {
        if (user.city === 'Москва') {
            user.city = 'Кострома';
        } else {
            console.log('Переселение не требуется')
        }
    } else {
        console.log('Переселение не требуется')
    }
}

console.log(user)

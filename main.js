const company = {
    id: 4,
    name: 'Smith&Wesson',
    address: 'Бульвар 10',
    ceo: {
        id: 90,
        name: 'Алексей',
        address: 'Центральная 3',
        son: {
            id: 34,
            name: 'Макс',
            address: 'Центральная 3',
        }
    },
    son: {
        id: 5,
        name: 'Булки Хлебы',
        address: 'Неаполитанская 10',
    }
}

console.log(company.son.id)
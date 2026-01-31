const age = 17;
let counter = 0;

if (age >= 18) {
    console.log("Вы взрослый")
    counter++;
} else if (age >= 12) {
    console.log("Вы подросток")
    counter++;
} else if (age >= 6) {
    console.log("Юный")
    counter++;
} else {
    console.log("Вы молодой")
}
console.log(counter);
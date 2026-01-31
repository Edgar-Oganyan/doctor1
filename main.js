const age = 1;
name = "res";

if (age > 10 || name === 'Rus') {
    console.log(true)
} else {
    console.log(false)
}


console.log((5 > 0) && ((2 !== 4) && ('a' !== 'A') || 0 === 1));
//           true   &&     (true   &&    true       ||  false)
//           true   &&     (true   ||  false)
//           true   &&  true
console.log(('abc' === 'abc') || (0 !== null && (true && (2 !== 4))) );
//            true            || ...
function sayhello(name) {
    return `hello ${name}`
}

console.log(sayhello("Nazbike"));
console.log(sayhello("Nurel"));
console.log(sayhello("Umar"));
console.log(sayhello("Akmat"));

function twoSumNUmber(a, b){
    return a + b;
}

console.log(twoSumNUmber(10, 15));
console.log(twoSumNUmber(20, 20));
console.log(twoSumNUmber(30, 10000));


function oneSumNumber(v, n){
    return v - n;
}

console.log(oneSumNumber (30, 10));
console.log(oneSumNumber (2000, 1000));
console.log(oneSumNumber (1000, 999));


function SumNumber(s, a){
    return s * a;
}

console.log(SumNumber(20, 5));
console.log(SumNumber(10, 3));
console.log(SumNumber(9, 9));

function Numbers(g, m){
    return g / m
}

console.log(Numbers(20, 10));


function sumArray(array){
    return array.reduce(acc, cur => cur+acc, 0)
}

console.log(([1,2,3,4,5,6,7,8,9,10]), "----");

function calculateAverge(){
    let sum= arr. reduce((acc, cur) =>acc + cur, 0);

    return sum/arr.length;
}

let arr=[1,2,3,4,5,6,7,8,9,10];

console.log(arr);

console.log(calculateAverge((1,2,3,4,5,6,7,8,9,10)));


let a: number = 102;
let b: number = 202;
let c: number = 301;

if (a > b) {
    if (a > c) {
        console.log("a is max");
    } else {
        console.log("c is max");
    }
} else {
    if (b > c) {
        console.log("b is max");
    } else {
        console.log("c is max");
    }
}
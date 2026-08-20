let a: number = 10222;
let b: number = 2022;
let c: number = 302;
let d: number = 40;

if (a > b && a > c && a > d) {
    console.log("a is max");
} else if (b > c && b > d) {
    console.log("b is max");
} else if (c > d) {
    console.log("c is max");
} else {
    console.log("d is max");
}
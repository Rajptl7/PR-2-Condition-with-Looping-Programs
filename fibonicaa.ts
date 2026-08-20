let n: number = 10;
let a: number = 0;
let b: number = 1;
let result: string = "";

for (let i: number = 0; i < n; i++) {
    result += a + " ";
    let c: number = a + b;
    a = b;
    b = c;
}

console.log(result);
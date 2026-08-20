// for(let i=1; i<=5; i++){
//     console.log(i);
// }

// let str='';
// for(let i=1; i<=5; i++){
//     str += `${i}, `;
// }

// console.log(str);

for (let i: number = 1; i <= 5; i++) {
    let pattern: string = "";
    for (let j: number = 1; j <= i; j++) {
        pattern += "*";
    }
    console.log(pattern);
}

// for (let i: number = 5; i >= 1; i--) {
//     let pattern: string = "";
//     for (let j: number = 1; j <= i; j++) {
//         pattern += j;
//     }
//     console.log(pattern);
// }
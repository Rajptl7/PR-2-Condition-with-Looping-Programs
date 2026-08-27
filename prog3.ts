let rows: number = 5;
let str: string = "";

for (let i = 1; i <= rows; i++) {
  for (let j = 1; j <= i; j++) {
    str += "* ";
  }
  str += "\n";
}

console.log(str);

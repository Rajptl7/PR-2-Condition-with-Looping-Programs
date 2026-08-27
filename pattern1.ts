let n: number = 4;

for (let i = 1; i <= n; i++) {
    let row: string = "";

    for (let j = 1; j <= n; j++) {
        row += "* ";
    }

    console.log(row);
}
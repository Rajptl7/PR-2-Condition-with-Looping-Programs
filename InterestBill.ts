// logInterest Bill
// Interest = P * N * R 
// P=principle of amount, N=No.of year, R=rate of interest

const P = 50000;
const N = 5;
const R = 0.07;

const interestAmount = P * N * R;
const Amount = P + interestAmount;

console.log(`principle of amount is: ${P}`);
console.log(`No of year: ${N}`);
console.log(`Rate of year: ${R}`);
console.log(`Interest Amount: ${interestAmount}`);
console.log(`Net Amount: ${Amount}`);
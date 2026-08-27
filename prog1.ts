// you are eligible and passed or not
let age: number = 20;
let marks: number = 75;

if (age >= 18) {
    if (marks >= 50) {
        console.log("You are eligible and passed.");
    } else {
        console.log("You are eligible and not failed.");
    }
} else {
    if (marks >= 50) {
        console.log("You are under 18 but passed.");
    } else {
        console.log("You are under 18 and failed.");
    }
}
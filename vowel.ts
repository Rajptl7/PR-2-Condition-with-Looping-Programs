let str: string = "A";

switch (str.toLowerCase()) { // toLowerCase() convert every string to lowercase
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
        console.log("Vowel");
        break;

    default:
        console.log("Not Vowel");
}
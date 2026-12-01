// Ternary operator:  condition ? valueIfTrue : valueIfFalse

const isLoggedIn: boolean = true;
const message: string = isLoggedIn ? 'Welcome back' : 'Please log in';
console.log(message);

// Playwright-style: pick a headless flag / base URL inline
const isCI: boolean = false;
const headless: boolean = isCI ? true : false;
const baseURL: string = isCI ? 'https://staging.example.com' : 'http://localhost:3000';
console.log(headless, baseURL);

// Nested ternary (keep it readable!)
const marks: number = 72;
const grade: string = marks >= 90 ? 'A' : marks >= 70 ? 'B' : 'C';
console.log(grade);

// Practice: use a ternary to print "Even" or "Odd" for a number
const num: number = 7;
// TODO

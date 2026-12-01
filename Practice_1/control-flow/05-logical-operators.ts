// &&  ||  !  ??  ?.  — short-circuit helpers used all over test code

const user = { name: 'Karthik', email: undefined as string | undefined };

// && : run the right side only if left is truthy
user.name && console.log('Has a name');

// || : fallback for any falsy value ('' , 0, undefined ...)
console.log(user.email || 'no-email@test.com');

// ?? : fallback ONLY for null/undefined (keeps 0 and '')
const timeout: number = 0;
console.log(timeout ?? 5000); // 0
console.log(timeout || 5000); // 5000

// ?. : optional chaining
console.log(user.email?.toUpperCase());

// ! : negation
const isVisible = false;
if (!isVisible) console.log('Element hidden');

// Practice: combine two conditions with && in an if statement
// TODO

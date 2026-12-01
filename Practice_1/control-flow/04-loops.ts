// Loops — used to iterate over locators, table rows, test data sets

const browsers: string[] = ['chromium', 'firefox', 'webkit'];

// classic for
for (let i = 0; i < browsers.length; i++) {
  console.log(i, browsers[i]);
}

// for...of (best with async/await in Playwright, e.g. `for (const row of await rows.all())`)
for (const b of browsers) {
  console.log(b);
}

// forEach (NOT await-friendly — avoid with async calls)
browsers.forEach((b, i) => console.log(i, b));

// while
let retries = 3;
while (retries > 0) {
  console.log('retrying, left:', retries);
  retries--;
}

// Practice: print only the browsers whose name has more than 6 characters
// TODO

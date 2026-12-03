// if / else if / else — used in Playwright to branch on page state or test data

const statusCode: number = 404;

if (statusCode === 200) {
  console.log('OK - page loaded');
} else if (statusCode === 404) {
  console.log('Not found - broken link');
} else {
  console.log('Other status');
}

// Playwright-style: choose a browser-specific step
const browserName: string = 'webkit';
if (browserName === 'chromium') {
  console.log('Run chromium-only workaround');
} else if (browserName === 'webkit') {
  console.log('Run webkit-only workaround');
} else {
  console.log('Default flow');
}

// Practice: write an if/else that prints "Pass" when score >= 40
const score: number = 55;

const score1: number = 54;
// TODO
const score2: number = 54;

const score3: number = 514;


// try / catch / finally — handle failures (e.g. element not found, timeouts)

function findElement(selector: string): string {
  if (selector === '') throw new Error('Selector is empty');
  return `found ${selector}`;
}

try {
  console.log(findElement('#login'));
  console.log(findElement(''));
} catch (error) {
  console.log('Caught:', (error as Error).message);
} finally {
  console.log('Always runs (e.g. cleanup / close browser)');
}

// Playwright-style (for later):
// try { await page.locator('#popup').click({ timeout: 2000 }); }
// catch { console.log('Popup not shown, continuing'); }

// Practice: wrap JSON.parse('{bad json') in try/catch and print a friendly message
// TODO

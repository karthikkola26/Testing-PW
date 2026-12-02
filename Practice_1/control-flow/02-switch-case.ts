// switch / case — handy for picking a URL, locator or test data by environment/role

const env: string = 'staging';

switch (env) {
  case 'dev':
    console.log('https://dev.example.com');
    break;
  case 'staging':
    console.log('https://staging.example.com');
    break;
  case 'prod':
    console.log('https://example.com');
    break;
  default:
    console.log('Unknown environment');
}

// Fall-through: several cases sharing one block
const role: string = 'editor';
switch (role) {
  case 'admin':
  case 'editor':
    console.log('Can edit content');
    break;
  default:
    console.log('Read only');
}

// Practice: switch on a day number (1-7) and print the day name
const day: number = 4.1;
// TODO

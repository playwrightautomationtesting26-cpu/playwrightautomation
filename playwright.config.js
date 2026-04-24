// @ts-check
const { devices, chromium } = require('@playwright/test');
const { trace } = require('console');

const config = {
  testDir: './tests',
  /* Maximum time one test can run for */
  timeout: 90 * 1000, //for all component validations in test scenario
  expect: { // only assertion validations
    //timeout: 9000
     timeout: 50 * 1000,
  },


   //reporter: 'html',
   //reporter: 'list',
    reporter: [['json', { outputFile: 'results.json' }]],
  //reporter: [['line'], ['allure-playwright']],

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    trace: 'on',
    //trace: 'retain-on-failure', //on off
  },

};

module.exports = config;


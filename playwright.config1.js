// @ts-check
const { devices, chromium } = require('@playwright/test');
const { trace } = require('console');
const { permission } = require('process');

const config = {
  testDir: './tests',
  /* Maximum time one test can run for */
  timeout: 90 * 1000,
  expect: {
    timeout: 9000
  },

  reporter: 'html',
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        //video: 'on',
        trace: 'on',
        //
        //By default-> Test file will trigger parallel & Individual tests in the file will run in sequence
        // workers: 3, 
        //retries: 1,
        //trace: 'retain-on-failure', //on off
        //viewpot:{width:720,height:720},   // not working
        //...devices['iPad Pro 11'],
        //------------------------------To handle SSL Exception----------------------------
        //ignoreHttpsErrors: true,
        //Permissions: ['Geolocation']

      }
    },
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: true,
        screenshot: 'on',
        trace: 'on',
        // trace: 'retain-on-failure', //on off
        // viewpot:{width:720,height:720},   // not working
        // ...devices['iPad Pro 11'],
        // ignoreHttpsErrors: true,
        // Permissions: ['Geolocation']
      }
    }
  ]
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */


};

module.exports = config;


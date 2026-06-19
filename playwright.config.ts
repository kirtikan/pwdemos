import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',

  //to change the timeout globally for all tests (default is 30 sec)---BY KIRTI  
  //timeout: 60000,

  //to apply longer wait for all expect conditions (defaulat is 5 sec)---BY KIRTI
  //expect: {timeout: 60000},

  //for tagging
  //grep: /@sanity/, // By KIRTI
  //grepInvert: /@regresssion/, // By KIRTI

  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  //retries: process.env.CI ? 2 : 0,  //this will be applicable if run from jenkins or so
  retries: 1, //---------> BY KIRTI

  /* Opt out of parallel tests on CI. */
  //workers: process.env.CI ? 1 : undefined,
  //workers: process.env.CI ? 1 : 1, // BY KIRTI
  workers: 2,

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  //reporter: 'html',
  reporter: [['html', { open: 'failure', outputFolder: 'html-report' }],
  // ['list'],
  // ['line'],
  // ['dot'],
  // ['junit',{outputFile: 'results.xml'}],
  // ['json',{outputFile: 'results.json'}],
  ['allure-playwright', 
    {
      outputFolder: 'allure-results',
      suiteTitle: true,
      environmentInfo: {
        // App Info
        App_URL: process.env.APP_URL || 'https://tutorialsninja.com/demo/',
        App_Version: process.env.APP_VERSION || '1.0.0',
        Environment: process.env.ENV || 'QA',

        // Browser & OS
        Browser: 'Chromium',
        Browser_Version: process.env.BROWSER_VERSION || 'latest',
        OS: process.platform,

        // Node & Playwright
        Node_Version: process.version,
        // Execution Info
        Execution_Mode: process.env.CI ? 'CI Pipeline' : 'Local',
        Run_By: process.env.USERNAME || process.env.USER || 'Kirti',
      }
    }
  ]
    //['./my-custom-reporter.ts']
  ],

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* launchOptions: {
      args: ["--start-maximized"],
    },*/

    // Set viewport to null to let the maximized window size take effect
    viewport: {width: 1200, height: 800}, //--for customized size 
    screenshot: 'only-on-failure', //--------BY KIRTI
    video: 'retain-on-failure', //---------- By KIRTI
    trace: 'on-first-retry',
    
    //headless: false,

    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://restful-booker.herokuapp.com', //for APIs will use this

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    //ignoreHTTPSErrors: true,
    permissions: ['geolocation']
    //testIdAttribute: 'data-pw', ----BY KIRTI
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      //fullyParallel: true //By KIRTI
    },
    /* 
       {
          name: 'firefox',
          use: { ...devices['Desktop Firefox'] },
        },
     
        {
          name: 'webkit',
          use: { ...devices['Desktop Safari'] },
        }, */

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './test',
  timeout: 30*1000,
  expect :{
    timeout: 40*1000,
  },
  reporter: [['list'], ['html', { open: 'never' }]],
  
  use: {
    browserName :'chromium',
    headless:false,
  },
  

});
module.exports=config;


import { defineConfig } from 'cypress'

export default defineConfig({
  responseTimeout: 30000,
  requestTimeout: 30000,

  env: {
    API_KEY: '$2a$10$1BIOef7WGfcqGiiLAsm.teIOLTi3YWkksMlwvXxXqbS9lL4riTzKa'
  },

  e2e: {
    baseUrl: 'https://api.jsonbin.io',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    video: false,
    screenshotOnRunFailure: false,
  }
})
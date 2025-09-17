const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "cypress-mochawesome-reporter", // ✅ use mochawesome
  reporterOptions: {
    charts: true,
    overwrite: false,
    html: true,
    json: true,
    reportDir: "cypress/reports", // folder where report will be saved
  },
  e2e: {
    setupNodeEvents(on, config) {
      // required for cypress-mochawesome-reporter
      require("cypress-mochawesome-reporter/plugin")(on);
    },
  },
});

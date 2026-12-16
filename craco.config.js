// CRA no lee los plugins de babel.config.js.
// Este archivo solo agrega istanbul cuando se mide la cobertura de Cypress.
module.exports = {
  babel: {
    plugins: process.env.CYPRESS_COVERAGE === 'true' ? ['istanbul'] : [],
  },
};

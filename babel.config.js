// ESLint parsea el proyecto con el preset de Create React App.
// La medición de Cypress no pasa por aquí: craco.config.js agrega istanbul.
module.exports = function babelConfig(api) {
  if (!process.env.BABEL_ENV && !process.env.NODE_ENV) {
    process.env.BABEL_ENV = 'development';
  }
  api.cache.forever();
  return {
    presets: ['react-app'],
  };
};

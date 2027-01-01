const JSDOMEnvironment = require('@jest/environment-jsdom-abstract').default;

module.exports = class extends JSDOMEnvironment {
  constructor(config, context) {
    super(config, context, require('jsdom'));
  }
};

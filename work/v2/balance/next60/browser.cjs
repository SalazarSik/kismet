'use strict'
// The optional browser path is for an isolated, headless test instance.
module.exports = engine => engine.name() === 'chromium' && process.env.CHROME_PATH
  ? { headless: true, executablePath: process.env.CHROME_PATH }
  : { headless: true }

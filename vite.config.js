// vite.config.js (CommonJS-версия, чтобы точно подхватилось)
const { defineConfig } = require("vite");

module.exports = defineConfig({
  base: "./", // делаем относительные пути: ./assets/...
});

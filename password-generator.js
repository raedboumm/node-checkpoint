const generator = require("generate-password");

function generatePassword() {
  return generator.generate({ length: 12, numbers: true, symbols: true, strict: true });
}

console.log(generatePassword());

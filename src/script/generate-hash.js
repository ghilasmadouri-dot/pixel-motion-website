// Génère le hash bcrypt d'un mot de passe.
// Usage : node src/script/generate-hash.js 'mon-mot-de-passe'
const bcrypt = require('bcryptjs');

const password = process.argv[2];
if (!password) {
  console.error("Usage : node src/script/generate-hash.js 'mon-mot-de-passe'");
  process.exit(1);
}
bcrypt.hash(password, 12).then((hash) => console.log(hash));

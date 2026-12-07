// Crée un compte administrateur.
// Usage : ADMIN_EMAIL=vous@exemple.fr ADMIN_PASSWORD='un-mot-de-passe-long' node src/script/create-admin.js
// MONGODB_URI est lu depuis .env.local puis .env. Aucun identifiant n'est écrit dans ce fichier.
const bcrypt = require('bcryptjs');
const { MongoClient } = require('mongodb');
require('dotenv').config({ path: '.env.local' });
require('dotenv').config();

async function createAdminUser() {
  const uri = process.env.MONGODB_URI;
  const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || '';

  if (!uri) {
    console.error('MONGODB_URI manquant (.env.local ou .env)');
    process.exit(1);
  }
  if (!email || password.length < 12) {
    console.error('Définissez ADMIN_EMAIL et ADMIN_PASSWORD (12 caractères minimum).');
    process.exit(1);
  }

  const client = new MongoClient(uri);
  try {
    await client.connect();
    const users = client.db().collection('users');

    if (await users.findOne({ email })) {
      console.log('Un compte existe déjà avec cet email.');
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const result = await users.insertOne({
      name: 'Admin',
      email,
      password: hashedPassword,
      role: 'admin',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    console.log(`Administrateur créé (id : ${result.insertedId})`);
  } catch (error) {
    console.error('Erreur :', error.message);
  } finally {
    await client.close();
  }
}

createAdminUser();

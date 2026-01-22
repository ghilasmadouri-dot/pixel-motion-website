// lib/mongodb.ts
import mongoose from 'mongoose';

/**
 * URI de connexion MongoDB depuis les variables d'environnement
 */
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Veuillez définir la variable d\'environnement MONGODB_URI dans .env.local'
  );
}

/**
 * Interface pour le cache de connexion global
 */
interface MongooseCache {
  conn: mongoose.Connection | null;
  promise: Promise<typeof mongoose> | null;
}

/**
 * Déclaration globale pour le cache de connexion
 * Évite les reconnexions multiples en développement (hot-reload)
 */
declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

// Initialiser le cache
const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

/**
 * Options de connexion MongoDB
 */
const connectionOptions: mongoose.ConnectOptions = {
  bufferCommands: false,
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
};

/**
 * Établit une connexion à MongoDB
 * Réutilise la connexion existante si disponible
 */
export async function dbConnect(): Promise<mongoose.Connection> {
  // Retourner la connexion existante si disponible
  if (cached.conn) {
    return cached.conn;
  }

  // Attendre la promesse de connexion en cours si elle existe
  if (cached.promise) {
    try {
      const mongooseInstance = await cached.promise;
      cached.conn = mongooseInstance.connection;
      return cached.conn;
    } catch (error) {
      // Réinitialiser en cas d'erreur
      cached.promise = null;
      throw error;
    }
  }

  // Créer une nouvelle connexion
  cached.promise = mongoose
    .connect(MONGODB_URI!, connectionOptions)
    .then((mongooseInstance) => {
      console.log('✅ Connexion à MongoDB établie');
      return mongooseInstance;
    });

  try {
    const mongooseInstance = await cached.promise;
    cached.conn = mongooseInstance.connection;
    
    // Gestionnaires d'événements
    cached.conn.on('error', (error) => {
      console.error('❌ Erreur MongoDB:', error);
    });
    
    cached.conn.on('disconnected', () => {
      console.warn('⚠️ MongoDB déconnecté');
      cached.conn = null;
      cached.promise = null;
    });
    
    cached.conn.on('reconnected', () => {
      console.log('🔄 MongoDB reconnecté');
    });
    
    return cached.conn;
  } catch (error) {
    // Réinitialiser le cache en cas d'erreur
    cached.promise = null;
    cached.conn = null;
    console.error('❌ Erreur de connexion à MongoDB:', error);
    throw error;
  }
}

/**
 * Déconnecte de MongoDB
 * Utile pour les tests ou le nettoyage
 */
export async function dbDisconnect(): Promise<void> {
  if (cached.conn) {
    await mongoose.disconnect();
    cached.conn = null;
    cached.promise = null;
    console.log('MongoDB déconnecté');
  }
}

/**
 * Vérifie l'état de la connexion
 */
export function isConnected(): boolean {
  return cached.conn?.readyState === 1;
}

// Export par défaut pour la compatibilité
export default dbConnect;

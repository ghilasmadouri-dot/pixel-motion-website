// models/User.ts
import mongoose, { Document, Schema, Model } from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * Rôles utilisateur
 */
export type UserRole = 'user' | 'admin' | 'editor';

/**
 * Interface définissant la structure d'un utilisateur
 */
export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
  
  // Méthodes
  comparePassword(candidatePassword: string): Promise<boolean>;
  updateLastLogin(): Promise<IUser>;
}

/**
 * Interface pour la création d'utilisateur
 */
export interface IUserInput {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

/**
 * Interface pour le modèle avec méthodes statiques
 */
interface IUserModel extends Model<IUser> {
  findByEmail(email: string): Promise<IUser | null>;
}

/**
 * Schema Mongoose pour le modèle utilisateur
 */
const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true,
      minlength: [2, 'Le nom doit contenir au moins 2 caractères'],
      maxlength: [100, 'Le nom ne peut pas dépasser 100 caractères'],
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: function(v: string) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: 'Format d\'email invalide',
      },
      index: true,
    },
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire'],
      minlength: [8, 'Le mot de passe doit contenir au moins 8 caractères'],
      select: false, // Ne pas retourner le mot de passe par défaut
    },
    role: {
      type: String,
      enum: {
        values: ['user', 'admin', 'editor'],
        message: 'Rôle invalide',
      },
      default: 'user',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function(_doc, ret) {
        ret.id = ret._id;
        delete ret.password;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Index pour les requêtes fréquentes
UserSchema.index({ role: 1, isActive: 1 });

/**
 * Middleware pre-save pour hasher le mot de passe
 */
UserSchema.pre('save', async function(next) {
  // Ne hasher que si le mot de passe a été modifié
  if (!this.isModified('password')) {
    return next();
  }
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

/**
 * Méthode pour comparer les mots de passe
 */
UserSchema.methods.comparePassword = async function(
  candidatePassword: string
): Promise<boolean> {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch {
    return false;
  }
};

/**
 * Méthode pour mettre à jour la dernière connexion
 */
UserSchema.methods.updateLastLogin = async function(): Promise<IUser> {
  this.lastLogin = new Date();
  return this.save();
};

/**
 * Méthode statique pour trouver par email
 */
UserSchema.statics.findByEmail = function(email: string): Promise<IUser | null> {
  return this.findOne({ email: email.toLowerCase().trim() }).select('+password');
};

// Création du modèle avec gestion du hot-reload
let UserModel: IUserModel;

try {
  UserModel = mongoose.model<IUser, IUserModel>('User');
} catch {
  UserModel = mongoose.model<IUser, IUserModel>('User', UserSchema);
}

export default UserModel;

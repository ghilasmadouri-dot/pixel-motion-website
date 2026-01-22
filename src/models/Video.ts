// models/Video.ts
import mongoose, { Document, Schema, Model } from 'mongoose';

/**
 * Interface définissant la structure d'une vidéo
 */
export interface IVideo extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  category?: string;
  tags?: string[];
  active: boolean;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface pour la création de vidéo (sans les champs auto-générés)
 */
export interface IVideoInput {
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  category?: string;
  tags?: string[];
  active?: boolean;
}

/**
 * Schema Mongoose pour le modèle vidéo
 */
const VideoSchema = new Schema<IVideo>(
  {
    title: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
      maxlength: [200, 'Le titre ne peut pas dépasser 200 caractères'],
      index: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, 'La description ne peut pas dépasser 2000 caractères'],
    },
    videoUrl: {
      type: String,
      required: [true, "L'URL de la vidéo est obligatoire"],
      trim: true,
      validate: {
        validator: function(v: string) {
          // Validation basique d'URL
          try {
            new URL(v);
            return true;
          } catch {
            return false;
          }
        },
        message: 'URL de vidéo invalide',
      },
    },
    thumbnailUrl: {
      type: String,
      trim: true,
      validate: {
        validator: function(v: string) {
          if (!v) return true; // Optionnel
          try {
            new URL(v);
            return true;
          } catch {
            return false;
          }
        },
        message: 'URL de miniature invalide',
      },
    },
    category: {
      type: String,
      trim: true,
      maxlength: [100, 'La catégorie ne peut pas dépasser 100 caractères'],
      index: true,
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: function(v: string[]) {
          return v.length <= 20;
        },
        message: 'Maximum 20 tags autorisés',
      },
    },
    active: {
      type: Boolean,
      default: true,
      index: true,
    },
    viewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true, // Gère automatiquement createdAt et updatedAt
    toJSON: {
      virtuals: true,
      transform: function(_doc, ret) {
        ret.id = ret._id;
        delete ret.__v;
        return ret;
      },
    },
    toObject: {
      virtuals: true,
    },
  }
);

// Index composé pour les requêtes fréquentes
VideoSchema.index({ active: 1, createdAt: -1 });
VideoSchema.index({ category: 1, active: 1 });

// Virtual pour déterminer si c'est une vidéo YouTube
VideoSchema.virtual('isYouTube').get(function() {
  if (!this.videoUrl) return false;
  return /(?:youtube\.com|youtu\.be)/.test(this.videoUrl);
});

// Virtual pour extraire l'ID YouTube
VideoSchema.virtual('youtubeId').get(function() {
  if (!this.videoUrl) return null;
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
  const match = this.videoUrl.match(regex);
  return match ? match[1] : null;
});

// Méthode pour incrémenter le compteur de vues
VideoSchema.methods.incrementViewCount = async function() {
  this.viewCount += 1;
  return this.save();
};

// Méthode statique pour trouver les vidéos par catégorie
VideoSchema.statics.findByCategory = function(category: string) {
  return this.find({ category, active: true }).sort({ createdAt: -1 });
};

// Méthode statique pour les vidéos populaires
VideoSchema.statics.findPopular = function(limit: number = 10) {
  return this.find({ active: true })
    .sort({ viewCount: -1 })
    .limit(limit);
};

// Création du modèle avec gestion du hot-reload
let VideoModel: Model<IVideo>;

try {
  // En développement, le modèle peut déjà exister
  VideoModel = mongoose.model<IVideo>('Video');
} catch {
  VideoModel = mongoose.model<IVideo>('Video', VideoSchema);
}

export default VideoModel;

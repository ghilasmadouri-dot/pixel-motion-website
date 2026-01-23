// models/Article.ts
import mongoose, { Document, Schema, Model } from 'mongoose';

/**
 * Interface définissant la structure d'un article
 */
export interface IArticle extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: 'actualites' | 'tutoriels' | 'coulisses' | 'tendances' | 'techniques' | 'conseils' | 'autre';
  tags: string[];
  author: {
    name: string;
    image?: string;
  };
  status: 'draft' | 'published' | 'archived';
  publishedAt?: Date;
  featured: boolean;
  readingTime: number;
  viewCount: number;
  active: boolean;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Interface pour la création d'article
 */
export interface IArticleInput {
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  category?: IArticle['category'];
  tags?: string[];
  author?: {
    name: string;
    image?: string;
  };
  status?: IArticle['status'];
  featured?: boolean;
  active?: boolean;
  metaTitle?: string;
  metaDescription?: string;
}

/**
 * Schema Mongoose pour le modèle Article
 */
const ArticleSchema = new Schema<IArticle>(
  {
    title: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
      maxlength: [200, 'Le titre ne peut pas dépasser 200 caractères'],
      index: true,
    },
    slug: {
      type: String,
      required: [true, 'Le slug est obligatoire'],
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    excerpt: {
      type: String,
      trim: true,
      maxlength: [500, "L'extrait ne peut pas dépasser 500 caractères"],
      default: '',
    },
    content: {
      type: String,
      required: [true, 'Le contenu est obligatoire'],
    },
    coverImage: {
      type: String,
      trim: true,
      validate: {
        validator: function (v: string) {
          if (!v) return true;
          try {
            new URL(v);
            return true;
          } catch {
            return false;
          }
        },
        message: "URL d'image invalide",
      },
    },
    category: {
      type: String,
      enum: ['actualites', 'tutoriels', 'coulisses', 'tendances', 'techniques', 'conseils', 'autre'],
      default: 'autre',
      index: true,
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: function (v: string[]) {
          return v.length <= 20;
        },
        message: 'Maximum 20 tags autorisés',
      },
    },
    author: {
      name: {
        type: String,
        required: [true, "Le nom de l'auteur est obligatoire"],
        default: 'Admin',
      },
      image: {
        type: String,
        trim: true,
      },
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
      index: true,
    },
    publishedAt: {
      type: Date,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    readingTime: {
      type: Number,
      default: 1,
      min: 1,
    },
    viewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    active: {
      type: Boolean,
      default: true,
      index: true,
    },
    metaTitle: {
      type: String,
      trim: true,
      maxlength: [70, 'Le meta title ne peut pas dépasser 70 caractères'],
    },
    metaDescription: {
      type: String,
      trim: true,
      maxlength: [160, 'La meta description ne peut pas dépasser 160 caractères'],
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (_doc, ret) {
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

// Index composés
ArticleSchema.index({ status: 1, active: 1, publishedAt: -1 });
ArticleSchema.index({ category: 1, status: 1, active: 1 });
ArticleSchema.index({ featured: 1, status: 1, publishedAt: -1 });
ArticleSchema.index({ title: 'text', content: 'text', tags: 'text' });

/**
 * Génère un slug à partir du titre
 */
ArticleSchema.statics.generateSlug = function (title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Supprimer les accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

/**
 * Calcule le temps de lecture
 */
ArticleSchema.statics.calculateReadingTime = function (content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
};

// Pre-save hook
ArticleSchema.pre('save', function (next) {
  // Générer le slug si non défini
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  // Calculer le temps de lecture
  if (this.content) {
    const wordsPerMinute = 200;
    const words = this.content.trim().split(/\s+/).length;
    this.readingTime = Math.max(1, Math.ceil(words / wordsPerMinute));
  }

  // Définir publishedAt lors de la première publication
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }

  next();
});

// Méthodes d'instance
ArticleSchema.methods.incrementViewCount = async function () {
  this.viewCount += 1;
  return this.save();
};

// Méthodes statiques
ArticleSchema.statics.findBySlug = function (slug: string) {
  return this.findOne({ slug, active: true, status: 'published' });
};

ArticleSchema.statics.findPublished = function (limit: number = 10) {
  return this.find({ active: true, status: 'published' })
    .sort({ publishedAt: -1 })
    .limit(limit);
};

ArticleSchema.statics.findByCategory = function (category: string, limit: number = 10) {
  return this.find({ category, active: true, status: 'published' })
    .sort({ publishedAt: -1 })
    .limit(limit);
};

ArticleSchema.statics.findFeatured = function (limit: number = 5) {
  return this.find({ featured: true, active: true, status: 'published' })
    .sort({ publishedAt: -1 })
    .limit(limit);
};

// Création du modèle avec gestion du hot-reload
let ArticleModel: Model<IArticle>;

try {
  ArticleModel = mongoose.model<IArticle>('Article');
} catch {
  ArticleModel = mongoose.model<IArticle>('Article', ArticleSchema);
}

export default ArticleModel;

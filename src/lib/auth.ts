// lib/auth.ts
import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import dbConnect from './mongodb';
import UserModel from '@/models/User';

// Extension des types NextAuth
declare module 'next-auth' {
  interface User {
    id: string;
    role?: string;
  }
  
  interface Session {
    user: {
      id?: string;
      role?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    role?: string;
  }
}

/**
 * Configuration NextAuth centralisée
 * À importer dans les routes API et les middlewares
 */
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { 
          label: 'Email', 
          type: 'email',
          placeholder: 'votre@email.com'
        },
        password: { 
          label: 'Mot de passe', 
          type: 'password' 
        },
      },
      async authorize(credentials) {
        // Même message quel que soit le problème : on ne révèle pas si l'email existe
        const INVALID = 'Email ou mot de passe incorrect';

        if (!credentials?.email || !credentials?.password) {
          throw new Error(INVALID);
        }

        try {
          await dbConnect();
          
          // Rechercher l'utilisateur AVEC le password
          const user = await UserModel.findByEmail(credentials.email);

          // Compte inexistant ou désactivé
          if (!user || user.isActive === false) {
            throw new Error(INVALID);
          }

          // Vérifier le mot de passe
          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isPasswordValid) {
            throw new Error(INVALID);
          }

          // Retourner les informations utilisateur
          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role || 'user',
          };
        } catch (error) {
          console.error('Erreur d\'authentification:', error);
          throw error;
        }
      },
    }),
  ],
  
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },
  
  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },
  
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
    
    async redirect({ url, baseUrl }) {
      // Sécurité: s'assurer que la redirection reste sur le domaine
      if (url.startsWith('/')) {
        return `${baseUrl}${url}`;
      }
      if (new URL(url).origin === baseUrl) {
        return url;
      }
      return baseUrl;
    },
  },
  
  pages: {
    signIn: '/login',
    signOut: '/logout',
    error: '/login',
  },
  
  secret: process.env.NEXTAUTH_SECRET,
  
  debug: process.env.NODE_ENV === 'development',
};
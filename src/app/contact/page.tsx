'use client'

import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
  return (
    <>
      <Header />
      <ContactSection />
      <Footer />
    </>
  );
};

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ success: false, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const result = await emailjs.send(
        'service_awoq1hr',
        'template_fdqf8su',
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        },
        'jDPWkjBpZnur8ac7I'
      );
      
      setStatus({ 
        success: true, 
        message: 'Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.' 
      });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      // Faire disparaître le message après 5 secondes
      setTimeout(() => {
        setStatus({ success: false, message: '' });
      }, 5000);
      
    } catch (error) {
      setStatus({ 
        success: false, 
        message: 'Erreur lors de l\'envoi. Veuillez réessayer ou nous contacter directement.' 
      });
      console.error('Erreur EmailJS:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* En-tête */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-green-800 sm:text-4xl">
            Contactez moi
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            je suis à votre écoute pour tous vos projets de création vidéo et motion design.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2">
          
          {/* Formulaire de contact */}
          <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12">
            <h3 className="text-2xl font-semibold text-green-800 mb-6">
              Envoyez moi un message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nom */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="block w-full rounded-lg border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm"
                  placeholder="Votre nom"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="block w-full rounded-lg border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm"
                  placeholder="votre@email.com"
                />
              </div>

              {/* Téléphone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="block w-full rounded-lg border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm"
                  placeholder="+33 X XX XX XX XX"
                />
              </div>

              {/* Sujet */}
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-900 mb-2">
                  Sujet *
                </label>
                <select
                  name="subject"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="block w-full rounded-lg border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="Devis">Demande de devis</option>
                  <option value="Info">Demande d'information</option>
                  <option value="Collaboration">Opportunité de collaboration</option>
                  <option value="Alternance">Proposition d'alternance</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="block w-full rounded-lg border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm resize-none"
                  placeholder="Décrivez votre projet..."
                />
              </div>

              {/* Message de statut */}
              {status.message && (
                <div className={`flex items-start gap-3 p-4 rounded-lg ${
                  status.success 
                    ? 'bg-green-50 text-green-800' 
                    : 'bg-red-50 text-red-800'
                }`}>
                  {status.success ? (
                    <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  )}
                  <p className="text-sm">{status.message}</p>
                </div>
              )}

              {/* Bouton */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <>
                    <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Envoyer le message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Informations de contact */}
          <div className="space-y-8">
            {/* Carte contact direct */}
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-8 text-white shadow-lg">
              <h3 className="text-2xl font-semibold mb-6">
                Contactez moi directement
              </h3>
              <p className="text-green-50 mb-8">
                Vous préférez je vous contacte directement ? Je suis disponibles par téléphone ou email.
              </p>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-green-100 mb-1">Email</p>
                    <a 
                      href="mailto:ghilaszmadouri@gmail.com" 
                      className="text-lg font-semibold hover:text-green-100 transition-colors"
                    >
                      ghilaszmadouri@gmail.com
                    </a>
                  </div>
                </div>

                {/* Téléphone */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-green-100 mb-1">Téléphone</p>
                    <a 
                      href="tel:+33766534014" 
                      className="text-lg font-semibold hover:text-green-100 transition-colors"
                    >
                      (+33) 07.66.53.40.14
                    </a>
                  </div>
                </div>

                {/* Localisation */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-green-100 mb-1">Localisation</p>
                    <p className="text-lg font-semibold">
                      Île-de-France
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Carte horaires */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-semibold text-green-800 mb-6">
                Disponibilité par téléphone et mail
              </h3>
              <div className="space-y-4 text-gray-600">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="font-medium">Lundi - Vendredi</span>
                  <span>9h00 - 18h00</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="font-medium">Samedi</span>
                  <span>Sur rendez-vous</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Dimanche</span>
                  <span className="text-gray-400">Fermé</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-sm text-orange-800">
                  <strong>Réponse rapide :</strong> Je m'engage à répondre à votre demande sous 24h/72hrs ouvrées.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
'use client'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import { AnimatedSection } from '@/components/animation/AnimatedSection'
import Image from 'next/image'
import type { NextPage } from 'next'

const experiences = [
  {
    title: "Monteur audiovisuel",
    company: "VIBES TV",
    period: "2024/2025",
    tasks: [
      "Réalisation d'un montage dynamique à partir de plusieurs angles de caméra, en synchronisant les pistes audio et vidéo",
      "Sélection et enchaînement des meilleures prises pour structurer un récit fluide et cohérent, en mettant en valeur les moments forts de l'interview",
      "Organisation en amont du tournage avec vérification et mise en place du matériel nécessaire",
      "Installation des caméras sur trépieds, branchement et positionnement des micros adaptés à la situation (cravates, perche...)",
      "Réglages techniques pour garantir une captation optimale de l'image et du son",
      "Visionnage des rushs et choix des plans les plus pertinents selon la qualité de l'image, le cadrage et l'intérêt du contenu",
      "Préparation d'un montage multi-cam en identifiant les meilleurs moments et les angles les plus adaptés à chaque séquence",
      "Conception d'un générique d'ouverture en animation 2D, en respectant les standards télé (format, durée, zones de sécurité)",
      "Réalisation graphique et animation d'éléments visuels (titres, logos, illustrations) dans un style adapté à l'univers de l'émission ou du programme"
    ]
  },
  {
    title: "Lead développeur web et web mobile",
    company: "Alt-rh consulting Melun",
    period: "Avril à juillet 2023",
    tasks: [
      "Bases du HTML, CSS, PHP et javascript",
      "Création d'un site dynamique avec WordPress"
    ]
  },
  {
    title: "Vendeur en papeterie",
    company: "",
    period: "2021/2022",
    tasks: [
      "Préparation des commandes et mise en rayons, balisage et étiquetage des produits",
      "Conseils produits et services aux clients",
      "Gestion des stocks"
    ]
  }
]

const formations = [
  {
    title: "Bachelor 3 Ynov Audiovisuel-Audiovisuel immersif, interactif et streaming",
    school: "Ynov Campus",
    period: "2025/2026"
  },
  {
    title: "« Monteur/Monteuse audiovisuel » Option Truquiste (RNCP 38752) Niveau 5",
    school: "Sirius production",
    period: ""
  },
  {
    title: "Formation de chez l'école des vidéastes",
    school: "",
    period: "",
    details: "Initiation à Première Pro, After effect et Davinci résolve"
  }
]

const certifications = [
  {
    title: "Lead développeur web et web mobile",
    details: "(Alt-rh consulting Melun Avril à juillet 2023) Bases du HTML, CSS, PHP et javascript. Création d'un site dynamique avec WordPress"
  },
  {
    title: "Création d'un site dynamique avec WordPress",
    details: "« OSEZ LE WEB » Roissy en Brie Décembre 2022"
  }
]

const competences = [
  { name: "Adobe After Effects", details: "Compositing, Motion design, Animation 2D" },
  { name: "DaVinci Resolve", details: "Montage, Compositing" },
  { name: "Adobe Premiere Pro", details: "Montage, Titrage, Transitions" },
  { name: "CapCut", details: "Montage mobile, Format vertical" },
  { name: "Canva", details: "Création de visuels, Mise en page" },
  { name: "Word", details: "Rédaction, Mise en forme" },
  { name: "Excel", details: "Tableaux, Formules de base" },
  { name: "Adobe Photoshop", details: "Retouche photo, Détourage, Photomontage" },
  { name: "Adobe Illustrator", details: "Illustration, Vectoriel, Logo" }
]

const CV: NextPage = () => {
  return (
    <>
      <Header />
      
      <main className="isolate w-full overflow-hidden">
        <div className="relative isolate -z-10 w-full">
          {/* Background pattern */}
          <svg
            aria-hidden="true"
            className="absolute inset-x-0 top-0 -z-10 h-[64rem] w-full stroke-gray-200 [mask-image:radial-gradient(32rem_32rem_at_center,white,transparent)]"
          >
            <defs>
              <pattern
                x="50%"
                y={-1}
                id="cv-pattern"
                width={200}
                height={200}
                patternUnits="userSpaceOnUse"
              >
                <path d="M.5 200V.5H200" fill="none" />
              </pattern>
            </defs>
            <svg x="50%" y={-1} className="overflow-visible fill-gray-50">
              <path
                d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
                strokeWidth={0}
              />
            </svg>
            <rect fill="url(#cv-pattern)" width="100%" height="100%" strokeWidth={0} />
          </svg>
          
          {/* Background blur effect */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 left-1/2 -z-10 -ml-24 transform-gpu overflow-hidden blur-3xl lg:ml-24 xl:ml-48"
          >
            <div
              style={{
                clipPath:
                  'polygon(63.1% 29.5%, 100% 17.1%, 76.6% 3%, 48.4% 0%, 44.6% 4.7%, 54.5% 25.3%, 59.8% 49%, 55.2% 57.8%, 44.4% 57.2%, 27.8% 47.9%, 35.1% 81.5%, 0% 97.7%, 39.2% 100%, 35.2% 81.4%, 97.2% 52.8%, 63.1% 29.5%)',
              }}
              className="aspect-801/1036 w-[50.0625rem] bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30"
            />
          </div>
          
          {/* Header Section */}
          <div className="w-full overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-36 pb-16 sm:pt-60 lg:px-8 lg:pt-32">
              <AnimatedSection animation="slide" direction="up">
                <div className="mx-auto max-w-4xl lg:mx-0 lg:flex lg:items-center lg:gap-x-16">
                  <div className="lg:w-0 lg:flex-1">
                    <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-pretty text-green-800 sm:text-7xl">
                      Ghilas Madouri
                    </h1>
                    <p className="mt-8 text-2xl sm:text-3xl font-medium text-pretty text-orange-400">
                      Monteur Vidéo
                    </p>
                    <p className="mt-6 text-base sm:text-lg/8 text-gray-600 max-w-2xl">
                      Je recherche une alternance pour une durée de 1 an avec un rythme de 2 semaines en entreprise et 1 semaine à l'école.
                    </p>
                    
                    {/* Contact Info */}
                    <div className="mt-8 space-y-4">
                      <div className="flex items-center text-gray-600">
                        <span className="text-orange-400 mr-3">📞</span>
                        <span className="font-medium">(+33) 07.66.53.40.14</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <span className="text-orange-400 mr-3">✉️</span>
                        <span className="font-medium">ghilaszmadouri@gmail.com</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <span className="text-orange-400 mr-3">📍</span>
                        <span className="font-medium">Mobilité Île de France</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <span className="text-orange-400 mr-3">♿</span>
                        <span className="font-medium">RQTH : Aménagement possible</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Photo de Ghilas */}
                  <div className="mt-12 lg:mt-0 lg:flex-shrink-0">
                    <div className="relative">
                      <Image
                        alt="Ghilas Madouri - Monteur Vidéo"
                        src="/photos/ghilas_avatar.png"
                        width={256}
                        height={256}
                        className="w-64 h-64 rounded-2xl object-cover border-4 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300"
                      />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-green-800/20 to-transparent"></div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>

        {/* Expériences Professionnelles */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="slide" direction="right" className="mb-20">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
                Expériences Professionnelles
              </h2>
            </div>
            
            <div className="mt-16 space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-green-600 to-orange-400"></div>
                  <div className="pl-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-green-800">{exp.title}</h3>
                        {exp.company && <p className="text-lg text-orange-400 font-medium">{exp.company}</p>}
                      </div>
                      <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full mt-2 sm:mt-0 w-fit">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-3">
                      {exp.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="text-gray-600 flex items-start">
                          <span className="text-orange-400 mr-3 mt-1 flex-shrink-0">•</span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Compétences */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-32">
          <AnimatedSection animation="zoom" direction="up" className="mb-20">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
                Compétences
              </h2>
            </div>
            
            <div className="mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {competences.map((comp, index) => (
                <div key={index} className="group">
                  <dt className="font-semibold text-green-800 text-lg mb-2">{comp.name}</dt>
                  <dd className="text-gray-600 text-sm">{comp.details}</dd>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Formations */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-32">
          <AnimatedSection animation="slide" direction="left" className="mb-20">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
                Formations
              </h2>
            </div>
            
            <div className="mt-16 space-y-8">
              {formations.map((formation, index) => (
                <div key={index} className="relative pl-8">
                  <div className="absolute left-0 top-2 w-3 h-3 bg-orange-400 rounded-full"></div>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-green-800 mb-1">{formation.title}</h3>
                      {formation.school && <p className="text-orange-400 font-medium mb-2">{formation.school}</p>}
                      {formation.details && <p className="text-gray-600 text-sm">{formation.details}</p>}
                    </div>
                    {formation.period && (
                      <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full mt-2 sm:mt-0 w-fit">
                        {formation.period}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Certifications */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-32">
          <AnimatedSection animation="slide" direction="right" className="mb-20">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
                Certifications
              </h2>
            </div>
            
            <div className="mt-16 space-y-8">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <h3 className="text-lg font-semibold text-green-800 mb-3">{cert.title}</h3>
                  <p className="text-gray-600">{cert.details}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Langues */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-32">
          <AnimatedSection animation="zoom" className="mb-20">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
                Langues
              </h2>
            </div>
            
            <div className="mt-16">
              <div className="bg-gradient-to-r from-green-50 to-orange-50 rounded-xl p-8 border border-green-200">
                <div className="flex items-center">
                  <span className="text-3xl mr-4">🇫🇷</span>
                  <div>
                    <h3 className="text-xl font-semibold text-green-800">Français</h3>
                    <p className="text-orange-400 font-medium">Langue maternelle</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Call to Action */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-32 mb-20">
          <AnimatedSection animation="bounce" className="text-center">
            <div className="mx-auto max-w-2xl">
              <div className="text-5xl mb-8">📄</div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl mb-6">
                Intéressé par mon profil ?
              </h2>
              <p className="text-base sm:text-lg/8 text-gray-600 mb-10 max-w-2xl mx-auto">
                N'hésitez pas à me contacter pour discuter d'opportunités d'alternance ou de collaboration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="mailto:ghilaszmadouri@gmail.com"
                  className="rounded-xl bg-green-800 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-center"
                >
                  Me contacter 📞
                </a>
                <a 
                  href="/CV%20Ghilas%20madouri.pdf"
                  download="CV_Ghilas_Madouri.pdf"
                  className="rounded-xl bg-orange-400 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 text-center"
                >
                  Télécharger le CV 📥
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </main>
      
      <Footer />
    </>
  )
}

export default CV
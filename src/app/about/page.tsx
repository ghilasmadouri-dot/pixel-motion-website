// app/about/page.tsx
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BackgroundPattern from '@/components/ui/BackgroundPattern';

export const metadata: Metadata = {
  title: 'À propos',
  description: 'Découvrez Pixel Motion, studio de création vidéo passionné par le motion design, le montage vidéo et les effets spéciaux.',
  keywords: [
    'à propos',
    'motion designer',
    'monteur vidéo freelance',
    'studio création vidéo',
    'Ghilas Madouri'
  ],
};

const skills = [
  { name: 'Adobe Premiere Pro', level: 100 },
  { name: 'Adobe After Effects', level: 85 },
  { name: 'DaVinci Resolve', level: 90 },
  { name: 'Cinema 4D', level: 60 },
  { name: 'Adobe Photoshop', level: 70 },
  { name: 'Adobe Illustrator', level: 75 },
];

const timeline = [
  {
    year: '2024',
    title: 'Création de Pixel Motion',
    description: 'Lancement officiel du studio de création vidéo et motion design, de Ghilas MADOURI.',
  },
  {
    year: '2023',
    title: 'Projets corporate majeurs',
    description: 'Collaboration avec des entreprises de renom pour des vidéos institutionnelles.',
  },
  {
    year: '2022',
    title: 'Spécialisation VFX',
    description: 'Formation avancée en effets spéciaux et compositing.',
  },
  {
    year: '2020',
    title: 'Premiers clients',
    description: 'Démarrage de l\'activité freelance en montage vidéo.',
  },
];

export default function AboutPage() {
  return (
    <>
      <BackgroundPattern />
      
      <div className="relative z-20 min-h-screen">
        <Header />
        
        <main className="pt-24">
          {/* Hero Section */}
          <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
                <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-2 lg:items-center">
                  {/* Texte */}
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight text-green-800 sm:text-3xl">
                      À propos de Pixel Motion
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                      Passionné par l'image et le mouvement, je crée des vidéos qui racontent 
                      des histoires et captivent les audiences. Chaque projet est une nouvelle 
                      aventure créative où je mets tout mon savoir-faire au service de votre vision.
                    </p>
                    <p className="mt-4 text-lg leading-8 text-gray-600">
                      Basé en Île-de-France, je travaille avec des clients de toute la France 
                      et à l'international pour des projets variés : vidéos corporate, 
                      événementielles, motion design, effets spéciaux et bien plus encore.
                    </p>
                    
                    <div className="mt-10 flex gap-x-6">
                      <a
                        href="mailto:madourighilas0@gmail.com"
                        className="rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-500 transition-colors"
                      >
                        Me contacter
                      </a>
                      <Link
                        href="/portfolio"
                        className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors"
                      >
                        Voir mes réalisations
                      </Link>
                    </div>
                  </div>
                  
                  {/* Image */}
                  <div className="relative flex items-center justify-center">
                    <div className="relative">
                      <div className="relative h-[500px] w-80 rounded-2xl overflow-hidden shadow-lg">
                        <Image
                          src="/photos/ghilas_profile2.jpg"
                          alt="Pixel Motion - Ghilas Madouri"
                          fill
                          className="object-cover object-center"
                          priority
                        />
                      </div>
                      {/* Décoration */}
                      <div className="absolute -bottom-4 -right-4 h-[480px] w-72 rounded-2xl bg-green-600/20 -z-10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Compétences */}
          <section className="py-16 bg-gray-50">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <h2 className="text-3xl font-bold tracking-tight text-green-800 sm:text-4xl">
                  Mes compétences
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                  Maîtrise des outils professionnels de l'industrie audiovisuelle.
                </p>
              </div>
              
              <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map((skill) => (
                  <div key={skill.name} className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-gray-900">{skill.name}</h3>
                      <span className="text-sm text-green-600 font-medium">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Timeline */}
          <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <h2 className="text-3xl font-bold tracking-tight text-green-800 sm:text-4xl">
                  Mon parcours
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                  Les étapes clés de mon aventure créative.
                </p>
              </div>
              
              <div className="mt-12 relative">
                {/* Ligne verticale */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-green-200 lg:left-1/2 lg:-translate-x-1/2" />
                
                <div className="space-y-12">
                  {timeline.map((item, index) => (
                    <div 
                      key={item.year}
                      className={`relative flex items-start gap-6 lg:gap-12 ${
                        index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                      }`}
                    >
                      {/* Point sur la timeline */}
                      <div className="absolute left-4 w-3 h-3 bg-green-600 rounded-full -translate-x-1/2 mt-2 lg:left-1/2" />
                      
                      {/* Contenu */}
                      <div className={`flex-1 ml-10 lg:ml-0 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:pl-12'}`}>
                        <span className="inline-block px-3 py-1 text-sm font-semibold text-green-700 bg-green-100 rounded-full mb-2">
                          {item.year}
                        </span>
                        <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                        <p className="mt-2 text-gray-600">{item.description}</p>
                      </div>
                      
                      {/* Spacer pour l'alignement */}
                      <div className="hidden lg:block flex-1" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-16 bg-green-600">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Prêt à donner vie à votre projet ?
              </h2>
              <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
                Contactez-moi pour discuter de votre projet vidéo. 
                Devis gratuit et personnalisé.
              </p>
              <div className="mt-8">
                <a
                  href="mailto:madourighilas0@gmail.com"
                  className="inline-flex items-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-green-600 shadow-sm hover:bg-green-50 transition-colors"
                >
                  Démarrer un projet
                  <span className="ml-2">→</span>
                </a>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
}

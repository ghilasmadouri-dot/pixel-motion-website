'use client'
import Image from 'next/image';
import Link from 'next/link';
import { AnimatedSection } from '@/components/animation/AnimatedSection';

const values = [
  {
    name: "Être à l'écoute de nos clients",
    description:
      'Savoir identifier les attentes de nos clients et y répondre de manière efficace et rapide.',
  },
  {
    name: 'Partager nos connaissances et nos idées',
    description:
      'Proposer des solutions innovantes et adaptées aux besoins de nos clients.',
  },
  {
    name: 'Apprentissage continu des nouvelles technologies et techniques',
    description:
      'Veille technologique permanente sur le montage vidéo et le motion design.',
  },
  {
    name: 'Être proactif',
    description:
      "Aller au devant des attentes de nos clients, et proposer plusieurs solutions en termes de storyboard et d'effets spéciaux (VFX / AFX).",
  },
  {
    name: 'Respect des délais',
    description:
      'La gestion des délais est un facteur clé pour les créateurs de contenu et influenceurs sur le Web et les réseaux sociaux. Ce critère est pour moi un facteur clé de succès sur lequel je suis extrêmement vigilant.',
  },
  {
    name: 'Qualité du travail',
    description:
     "Mes créations sont soumises à votre appréciation à date de réception, et plusieurs itérations correctives sont possibles (me contacter pour plus d'informations).",
  },
]

export default function HeroSection() {
  return (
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
              id="1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84"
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
          <rect fill="url(#1f932ae7-37de-4c0a-a8b0-a6e3b4d44b84)" width="100%" height="100%" strokeWidth={0} />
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
            className="aspect-801/1036 w-[50.0625rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30"
          />
        </div>
        
        {/* Hero content */}
        <div className="w-full overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-36 pb-32 sm:pt-60 lg:px-8 lg:pt-32">
            <div className="mx-auto max-w-2xl gap-x-14 lg:mx-0 lg:flex lg:max-w-none lg:items-center">
              <div className="relative w-full lg:max-w-xl lg:shrink-0 xl:max-w-2xl">
                
                {/* Photo de Ghilas */}
                <div className="mb-8 flex items-center gap-6">
                  <Image
                    src="/photos/ghilas_profile2.jpg"
                    alt="Ghilas Madouri - Motion Designer & Monteur Vidéo (+ Truquiste)"
                    width={300}
                    height={300}
                    className="rounded-full object-cover ring-4 ring-green-600/20"
                  />
                  <div>
                    <p className="text-2xl font-semibold text-green-700">Ghilas Madouri</p>
                    <p className="text-base text-gray-500">Motion Designer & Monteur Vidéo Professionnel</p>
                  </div>
                </div>

                <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-pretty text-green-800 sm:text-7xl">
                 Je crée pour vous des vidéos façonnées avec passion ...
                </h1>
                <p className="mt-8 text-base sm:text-lg font-medium text-pretty text-gray-500 sm:max-w-md sm:text-xl/8 lg:max-w-none">
                  De la vidéo événementielle comme un mariage ou anniversaire, à la vidéo corporate pour votre entreprise, je suis là pour vous accompagner dans vos projets.
                </p>
                
                {/* Boutons CTA */}
                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center justify-center rounded-lg bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-green-500 transition-colors"
                  >
                    Voir mes réalisations
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-base font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    Me contacter
                  </Link>
                </div>
              </div>
              
              <AnimatedSection animation="slide" direction="right" className="mt-8 sm:mt-0">
                {/* Image gallery */}
                <div className="mt-14 flex justify-center sm:justify-end gap-2 sm:gap-4 lg:gap-8 sm:-mt-44 sm:justify-start sm:pl-20 lg:mt-0 lg:pl-0">
                  <div className="ml-auto w-24 sm:w-32 md:w-44 flex-none space-y-6 pt-32 sm:ml-0 sm:pt-60 lg:order-last lg:pt-36 xl:order-none xl:pt-80">
                    <div className="relative">
                      <Image
                        alt="Image de production vidéo"
                        src="/photos/slider_home/behind-the-scenes-2023-11-27-05-37-23-utc.jpg"
                        width={176}
                        height={264}
                        className="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                    </div>
                  </div>
                  
                  <div className="mr-auto w-24 sm:w-32 md:w-44 flex-none space-y-6 sm:space-y-10 sm:mr-0 sm:pt-72 lg:pt-56">
                    <div className="relative">
                      <Image
                        alt="Image de production créative"
                        src="/photos/slider_home/two-photographers-working-on-the-computers-in-the-2023-11-27-04-58-01-utc.jpg"
                        width={176}
                        height={264}
                        className="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                    </div>
                    <div className="relative">
                      <Image
                        alt="Image d'équipe créative"
                        src="/photos/slider_home/camera-at-a-live-media-conference-2024-10-18-14-07-51-utc.jpg"
                        width={176}
                        height={264}
                        className="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                    </div>
                  </div>
                  
                  <div className="w-24 sm:w-32 md:w-44 flex-none space-y-6 sm:space-y-8 pt-16 sm:pt-0">
                    <div className="relative">
                      <Image
                        alt="Image de matériel vidéo"
                        src="/photos/slider_home/cameras-at-a-live-media-conference-2024-10-18-09-26-58-utc.jpg"
                        width={176}
                        height={264}
                        className="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                    </div>
                    <div className="relative">
                      <Image
                        alt="Image de production"
                        src="/photos/slider_home/colorist-examining-script-at-office-2023-11-27-05-28-16-utc.jpg"
                        width={176}
                        height={264}
                        className="aspect-2/3 w-full rounded-xl bg-gray-900/5 object-cover shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-gray-900/10 ring-inset" />
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
      
      {/* Content section - CENTRÉ */}
      <div className="mx-auto -mt-12 max-w-7xl px-4 sm:px-6 sm:mt-0 lg:px-8 xl:-mt-8">
        <div className="mx-auto max-w-4xl text-center">
          <AnimatedSection animation="slide" direction="left" className="my-8">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
              Mon objectif pour vous satisfaire
            </h2>
          </AnimatedSection>
          <div className="mt-6">
            <p className="text-lg sm:text-xl/8 text-gray-600">
              L'objectif est de vous accompagner tout au long du processus d&apos;élaboration et de conception de l&apos;histoire que vous souhaitez raconter dans le cadre de votre entreprise, ou avec vos amis.
            </p>
            <p className="mt-10 text-base/7 text-gray-700">
              Pour cela, je suis en mesure de vous proposer des prestations de tournage sur site (prise de vue, prise de son, éclairage, ...) jusqu&apos;à l&apos;édition vidéo. Je suis également en mesure de vous proposer des prestations de motion design et d&apos;effets spéciaux.
            </p>
          </div>
        </div>
      </div>

      {/* Image section */}
      <AnimatedSection animation="bounce" className="my-8 px-4 sm:px-0">
        <div className="mt-10 sm:mt-10 xl:mx-auto xl:max-w-[640px]">
          <Image
            alt="Réglages colorimétrie dans logiciel montage"
            src="/photos/color-grading-graph-or-rgb-colour-correction-indic-2023-11-27-05-30-48-utc.jpg"
            width={2832}
            height={1133}
            className="aspect-5/2 w-full object-cover xl:rounded-3xl"
          />
        </div>
      </AnimatedSection>
      
      {/* Values section - CENTRÉ */}
      <AnimatedSection animation="zoom" className="my-8">
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 sm:mt-40">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
              Mes valeurs
            </h2>
            <p className="mt-6 text-base sm:text-lg/8 text-gray-600">
              Je suis passionné par ce que je fais et dévoué à offrir les meilleurs résultats à mes clients. Voici mes valeurs clés :
            </p>
          </div>
          <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-base/7 sm:grid-cols-2 lg:mx-auto lg:max-w-none lg:grid-cols-3">
            {values.map((value) => (
              <div key={value.name} className="text-center">
                <dt className="font-semibold text-green-800">{value.name}</dt>
                <dd className="mt-1 text-gray-600">{value.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </AnimatedSection>
    </main>
  )
}
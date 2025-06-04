'use client'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import { AnimatedSection } from '@/components/animation/AnimatedSection'
import type { NextPage } from 'next'

const Price: NextPage = () => {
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
                id="pricing-pattern"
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
            <rect fill="url(#pricing-pattern)" width="100%" height="100%" strokeWidth={0} />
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
          
          {/* Hero Section */}
          <div className="w-full overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-36 pb-16 sm:pt-60 lg:px-8 lg:pt-32">
              <div className="mx-auto max-w-2xl lg:mx-0">
                <AnimatedSection animation="slide" direction="left">
                  <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-pretty text-green-800 sm:text-7xl">
                    🎬 Grille Tarifaire
                  </h1>
                  <p className="mt-8 text-base sm:text-lg font-medium text-pretty text-gray-500 sm:max-w-md sm:text-xl/8 lg:max-w-none">
                    Montage Vidéo Professionnel
                  </p>
                  <p className="mt-4 text-lg text-orange-400 font-medium">
                    🔹 Des prestations sur mesure adaptées à vos besoins !
                  </p>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </div>

        {/* Tarifs à l'heure */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="slide" direction="right" className="mb-20">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
                ⏱️ Tarifs à l'heure
              </h2>
              <p className="mt-6 text-base sm:text-lg/8 text-gray-600">
                💼 Idéal pour les petites retouches ou montages courts
              </p>
            </div>
            
            <div className="mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-base/7 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-4">🎥 Montage Standard</dt>
                <dd className="text-3xl sm:text-4xl font-semibold tracking-tight text-orange-400 mb-2">
                  XX €<span className="text-lg text-gray-600">/h</span>
                </dd>
                <dd className="text-gray-600">Montage basique, transitions simples</dd>
              </div>
              
              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-4">✨ Effets Spéciaux / Motion Design</dt>
                <dd className="text-3xl sm:text-4xl font-semibold tracking-tight text-orange-400 mb-2">
                  XX €<span className="text-lg text-gray-600">/h</span>
                </dd>
                <dd className="text-gray-600">Motion design, VFX avancés</dd>
              </div>
              
              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-4">🎨 Correction Colorimétrique Avancée</dt>
                <dd className="text-3xl sm:text-4xl font-semibold tracking-tight text-orange-400 mb-2">
                  XX €<span className="text-lg text-gray-600">/h</span>
                </dd>
                <dd className="text-gray-600">Étalonnage professionnel</dd>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Forfaits par projet */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-32">
          <AnimatedSection animation="zoom" direction="up" className="mb-20">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
                📦 Forfaits par Projet
              </h2>
              <p className="mt-6 text-base sm:text-lg/8 text-gray-600">
                Prix indicatifs, ajustables selon vos besoins
              </p>
            </div>
            
            <div className="mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 text-base/7 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-2 flex items-center">
                  <span className="text-2xl mr-3">🎥</span>
                  Montage Simple
                </dt>
                <dd className="text-sm text-gray-500 mb-3">Durée : 1-3 minutes</dd>
                <dd className="text-3xl sm:text-4xl font-semibold tracking-tight text-orange-400">XX €</dd>
              </div>

              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-2 flex items-center">
                  <span className="text-2xl mr-3">🏢</span>
                  Vidéo Corporate
                </dt>
                <dd className="text-sm text-gray-500 mb-3">Durée : 3-5 minutes</dd>
                <dd className="text-3xl sm:text-4xl font-semibold tracking-tight text-orange-400">XX €</dd>
              </div>

              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-2 flex items-center">
                  <span className="text-2xl mr-3">🎶</span>
                  Clip Musical
                </dt>
                <dd className="text-sm text-gray-500 mb-3">Durée : 2-5 minutes</dd>
                <dd className="text-3xl sm:text-4xl font-semibold tracking-tight text-orange-400">XX €</dd>
              </div>

              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-2 flex items-center">
                  <span className="text-2xl mr-3">🎞️</span>
                  Court-métrage
                </dt>
                <dd className="text-sm text-gray-500 mb-3">Durée : 5-20 minutes</dd>
                <dd className="text-3xl sm:text-4xl font-semibold tracking-tight text-orange-400">XX €</dd>
              </div>

              <div className="group sm:col-span-2 lg:col-span-1">
                <dt className="font-semibold text-green-800 text-lg mb-2 flex items-center">
                  <span className="text-2xl mr-3">📺</span>
                  Publicité
                </dt>
                <dd className="text-sm text-gray-500 mb-3">Durée : 15-60 secondes</dd>
                <dd className="text-3xl sm:text-4xl font-semibold tracking-tight text-orange-400">XX €</dd>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Services complémentaires */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-32">
          <AnimatedSection animation="slide" direction="left" className="mb-20">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl">
                🎯 Services Complémentaires
              </h2>
            </div>
            
            <div className="mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 text-base/7 sm:grid-cols-2 lg:mx-0 lg:max-w-none">
              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-2 flex items-center">
                  <span className="text-2xl mr-3">🎨</span>
                  Correction colorimétrique avancée
                </dt>
                <dd className="text-2xl font-semibold tracking-tight text-orange-400">+XX €</dd>
              </div>

              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-2 flex items-center">
                  <span className="text-2xl mr-3">🔊</span>
                  Mixage et optimisation audio
                </dt>
                <dd className="text-2xl font-semibold tracking-tight text-orange-400">+XX €</dd>
              </div>

              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-2 flex items-center">
                  <span className="text-2xl mr-3">🕹️</span>
                  Animation / Motion design
                </dt>
                <dd className="text-2xl font-semibold tracking-tight text-orange-400">Sur devis</dd>
              </div>

              <div className="group">
                <dt className="font-semibold text-green-800 text-lg mb-2 flex items-center">
                  <span className="text-2xl mr-3">⏳</span>
                  Livraison express
                </dt>
                <dd className="text-2xl font-semibold tracking-tight text-orange-400">+XX % du prix total</dd>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Call to Action */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-32 mb-20">
          <AnimatedSection animation="bounce" className="text-center">
            <div className="mx-auto max-w-2xl">
              <div className="text-5xl mb-8">💡</div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-pretty text-green-800 sm:text-5xl mb-6">
                Besoin d'un devis personnalisé ?
              </h2>
              <p className="text-base sm:text-lg/8 text-gray-600 mb-10 max-w-2xl mx-auto">
                Chaque projet est unique. Contactez-nous pour discuter de vos besoins spécifiques 
                et obtenir un devis adapté à votre vision créative.
              </p>
              <div className="mt-10">
                <button className="rounded-xl bg-green-800 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  Contactez-moi 📞
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </main>
      
      <Footer />
    </>
  )
}

export default Price
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, ArrowRight, CheckCircle, Star, Zap, Shield, Globe } from 'lucide-react'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Ultra Rapide",
      description: "Optimisé pour des performances exceptionnelles"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Sécurisé",
      description: "Protection avancée de vos données"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Accessible",
      description: "Disponible partout, à tout moment"
    }
  ]

  const testimonials = [
    {
      name: "Marie Dupont",
      role: "CEO, TechCorp",
      content: "Une expérience utilisateur exceptionnelle qui a transformé notre façon de travailler.",
      rating: 5
    },
    {
      name: "Jean Martin",
      role: "Designer, CreativeStudio",
      content: "Design impeccable et fonctionnalités innovantes. Je recommande vivement !",
      rating: 5
    },
    {
      name: "Sophie Bernard",
      role: "Product Manager, StartupXYZ",
      content: "Le meilleur investissement que nous ayons fait pour notre équipe.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold gradient-text">Premium</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-dark-600 hover:text-primary-600 transition-colors">Fonctionnalités</a>
              <a href="#testimonials" className="text-dark-600 hover:text-primary-600 transition-colors">Témoignages</a>
              <a href="#pricing" className="text-dark-600 hover:text-primary-600 transition-colors">Tarifs</a>
              <button className="btn-primary">Commencer</button>
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-dark-600 hover:text-primary-600">Fonctionnalités</a>
              <a href="#testimonials" className="block text-dark-600 hover:text-primary-600">Témoignages</a>
              <a href="#pricing" className="block text-dark-600 hover:text-primary-600">Tarifs</a>
              <button className="btn-primary w-full">Commencer</button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Transformez votre{' '}
              <span className="gradient-text">expérience digitale</span>
            </h1>
            <p className="text-xl text-dark-600 mb-8 max-w-2xl mx-auto">
              Découvrez une plateforme premium conçue pour propulser votre succès vers de nouveaux sommets
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary text-lg">
                Commencer gratuitement <ArrowRight className="inline ml-2 w-5 h-5" />
              </button>
              <button className="btn-secondary text-lg">
                En savoir plus
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16"
          >
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-8 shadow-2xl">
              <div className="bg-dark-900 rounded-2xl p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-dark-700 rounded w-3/4"></div>
                  <div className="h-4 bg-dark-700 rounded w-1/2"></div>
                  <div className="h-4 bg-dark-700 rounded w-5/6"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Fonctionnalités Premium</h2>
            <p className="text-xl text-dark-600 max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour réussir, en un seul endroit
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="text-primary-600 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-dark-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Ce que nos clients disent</h2>
            <p className="text-xl text-dark-600 max-w-2xl mx-auto">
              Découvrez les témoignages de nos utilisateurs satisfaits
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-dark-700 mb-6">{testimonial.content}</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-dark-500 text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Tarifs simples et transparents</h2>
            <p className="text-xl text-dark-600 max-w-2xl mx-auto">
              Choisissez le plan qui correspond le mieux à vos besoins
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <h3 className="text-2xl font-bold mb-2">Gratuit</h3>
              <p className="text-dark-500 mb-6">Pour commencer</p>
              <div className="text-4xl font-bold mb-6">0€<span className="text-lg font-normal text-dark-500">/mois</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  1 projet
                </li>
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Support email
                </li>
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Mises à jour
                </li>
              </ul>
              <button className="btn-secondary w-full">Commencer</button>
            </motion.div>

            {/* Pro Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="card border-2 border-primary-500 relative"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Populaire
              </div>
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <p className="text-dark-500 mb-6">Pour les professionnels</p>
              <div className="text-4xl font-bold mb-6">29€<span className="text-lg font-normal text-dark-500">/mois</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Projets illimités
                </li>
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Support prioritaire
                </li>
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Analytics avancés
                </li>
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  API access
                </li>
              </ul>
              <button className="btn-primary w-full">Choisir Pro</button>
            </motion.div>

            {/* Enterprise Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <h3 className="text-2xl font-bold mb-2">Entreprise</h3>
              <p className="text-dark-500 mb-6">Pour les grandes équipes</p>
              <div className="text-4xl font-bold mb-6">99€<span className="text-lg font-normal text-dark-500">/mois</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Tout dans Pro
                </li>
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Support dédié 24/7
                </li>
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  SSO & SAML
                </li>
                <li className="flex items-center text-dark-600">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  SLA garanti
                </li>
              </ul>
              <button className="btn-secondary w-full">Contacter</button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-12 text-white"
          >
            <h2 className="text-4xl font-bold mb-4">Prêt à commencer ?</h2>
            <p className="text-xl mb-8 text-primary-100">
              Rejoignez des milliers d'utilisateurs satisfaits et transformez votre expérience dès aujourd'hui
            </p>
            <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl">
              Commencer gratuitement
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <span className="text-2xl font-bold gradient-text">Premium</span>
              <p className="mt-4 text-dark-400">
                Transformez votre expérience digitale avec notre plateforme premium.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produit</h4>
              <ul className="space-y-2 text-dark-400">
                <li><a href="#" className="hover:text-white transition-colors">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tarifs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Intégrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-dark-400">
                <li><a href="#" className="hover:text-white transition-colors">À propos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carrières</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-dark-400">
                <li><a href="#" className="hover:text-white transition-colors">Centre d'aide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Statut</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-dark-800 mt-12 pt-8 text-center text-dark-400">
            <p>&copy; 2024 Premium Frontend. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

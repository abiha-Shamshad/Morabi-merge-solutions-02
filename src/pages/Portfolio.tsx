import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'HealthTrack Pro',
    category: 'Mobile App',
    client: 'MedCore Inc.',
    description: 'A comprehensive health monitoring app with AI-powered insights, medication reminders, and real-time doctor consultations.',
    tech: ['Flutter', 'Firebase', 'Python', 'TensorFlow'],
    emoji: '🏥',
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    duration: '5 months',
    impact: '50K+ users',
  },
  {
    id: 2,
    title: 'RetailFlow ERP',
    category: 'Enterprise Software',
    client: 'MegaMart Pakistan',
    description: 'End-to-end retail management system handling inventory, sales, HR, and multi-branch operations with real-time analytics.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    emoji: '🏪',
    color: '#FFB6C1',
    highlight: '#E8789A',
    duration: '8 months',
    impact: '3x efficiency',
  },
  {
    id: 3,
    title: 'EduLearn Platform',
    category: 'Web App',
    client: 'BrightFuture Academy',
    description: 'Interactive e-learning platform with live classes, AI-generated quizzes, progress tracking, and certificate management.',
    tech: ['Next.js', 'MongoDB', 'WebRTC', 'AWS'],
    emoji: '📚',
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    duration: '6 months',
    impact: '10K+ students',
  },
  {
    id: 4,
    title: 'LogiTrack',
    category: 'Mobile App',
    client: 'SwiftFreight Ltd.',
    description: 'Real-time logistics tracking app for fleet management, driver communication, and shipment status updates.',
    tech: ['React Native', 'Node.js', 'MongoDB', 'Google Maps API'],
    emoji: '🚚',
    color: '#FFB6C1',
    highlight: '#E8789A',
    duration: '4 months',
    impact: '200+ drivers',
  },
  {
    id: 5,
    title: 'FinPulse Dashboard',
    category: 'Web App',
    client: 'CapitalFirst Bank',
    description: 'Advanced financial analytics dashboard with predictive modeling, risk assessment, and real-time market data.',
    tech: ['Vue.js', 'Python', 'Django', 'PostgreSQL'],
    emoji: '💹',
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    duration: '7 months',
    impact: '$2M+ tracked daily',
  },
  {
    id: 6,
    title: 'AgroSmart',
    category: 'Enterprise Software',
    client: 'GreenFields Agri',
    description: 'IoT-powered smart farming platform for crop monitoring, weather predictions, and automated irrigation control.',
    tech: ['React', 'IoT/MQTT', 'Python', 'AWS IoT'],
    emoji: '🌾',
    color: '#FFB6C1',
    highlight: '#E8789A',
    duration: '9 months',
    impact: '30% yield increase',
  },
  {
    id: 7,
    title: 'StyleHub',
    category: 'Web App',
    client: 'Trendy Fashion PK',
    description: 'Full-stack fashion e-commerce platform with AR try-on, AI recommendations, and seamless checkout experience.',
    tech: ['Next.js', 'Stripe', 'MongoDB', 'TensorFlow'],
    emoji: '👗',
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    duration: '5 months',
    impact: '500% sales growth',
  },
  {
    id: 8,
    title: 'TaskForce',
    category: 'Mobile App',
    client: 'BuildRight Construction',
    description: 'Project management app for construction teams with real-time task tracking, document management, and site updates.',
    tech: ['Flutter', 'Firebase', 'Node.js', 'GCP'],
    emoji: '🏗️',
    color: '#FFB6C1',
    highlight: '#E8789A',
    duration: '3 months',
    impact: '40% faster delivery',
  },
];

const categories = ['All', 'Mobile App', 'Web App', 'Enterprise Software'];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 orb float-animation"
          style={{ background: 'radial-gradient(circle, #FFB6C1, transparent)', opacity: 0.35 }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-6 text-white"
            style={{ background: 'linear-gradient(135deg, #E8789A, #5BA4CF)' }}>
            OUR PORTFOLIO
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            Work That Speaks <span className="gradient-text">For Itself</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Explore our portfolio of successful projects across industries —
            each one a story of collaboration, innovation, and impact.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center items-center">
            <Filter size={16} className="text-gray-400" />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${activeFilter === cat
                    ? 'text-white shadow-lg scale-105'
                    : 'glass text-gray-500 hover:text-gray-700 hover:scale-105'
                  }`}
                style={activeFilter === cat
                  ? { background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }
                  : {}}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="portfolio-card glass rounded-3xl overflow-hidden relative group cursor-pointer"
              >
                {/* Card Header */}
                <div className="relative h-40 flex items-center justify-center overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${project.color}60, ${project.color}20)` }}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(135deg, ${project.color}90, ${project.highlight}40)` }} />
                  <span className="text-6xl relative z-10 group-hover:scale-110 transition-transform duration-300">
                    {project.emoji}
                  </span>
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 rounded-full text-xs font-semibold text-white"
                      style={{ background: `${project.highlight}cc` }}>
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-800 mb-1">{project.title}</h3>
                  <p className="text-xs text-gray-400 mb-2 font-medium">{project.client}</p>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{project.description}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 3).map((t, j) => (
                      <span key={j} className="text-xs px-2 py-1 rounded-md font-medium"
                        style={{ background: `${project.color}40`, color: project.highlight }}>
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-400">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-4 border-t border-gray-100 pt-3">
                    <span>⏱ {project.duration}</span>
                    <span>📈 {project.impact}</span>
                  </div>

                  <Link
                    to={`/case-study/${project.id}`}
                    className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:opacity-90"
                    style={{ background: `linear-gradient(135deg, ${project.color}60, ${project.color}30)`, color: project.highlight }}
                  >
                    View Case Study <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Your Project Could Be <span className="gradient-text">Next</span>
          </h2>
          <p className="text-gray-500 mb-8">Let's create something remarkable together.</p>
          <Link to="/contact"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
            Start Your Project <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Portfolio;

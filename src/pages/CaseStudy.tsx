import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Users, BarChart, CheckCircle } from 'lucide-react';

const caseStudies: Record<string, {
  id: number;
  title: string;
  category: string;
  client: string;
  emoji: string;
  color: string;
  highlight: string;
  duration: string;
  team: string;
  impact: string;
  challenge: string;
  solution: string;
  tech: string[];
  results: string[];
  features: string[];
}> = {
  '1': {
    id: 1,
    title: 'HealthTrack Pro',
    category: 'Mobile App',
    client: 'MedCore Inc.',
    emoji: '🏥',
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    duration: '5 months',
    team: '4 developers',
    impact: '50K+ active users',
    challenge: 'MedCore needed a comprehensive health monitoring solution that could handle real-time biometric data, integrate with wearables, and provide AI-driven health insights — all while ensuring HIPAA compliance and an intuitive user experience.',
    solution: 'We designed a cross-platform Flutter app with a Python-based AI backend. The system integrates with Fitbit, Apple Watch, and custom IoT sensors, processes health data in real-time, and delivers personalized insights through a beautifully crafted mobile interface.',
    tech: ['Flutter', 'Firebase', 'Python', 'TensorFlow', 'FastAPI', 'AWS HealthLake'],
    results: [
      '50,000+ active users within 3 months of launch',
      '4.8/5 App Store rating with 2,000+ reviews',
      '30% reduction in unnecessary doctor visits',
      'Featured in "Top Health Apps 2024" by Forbes',
    ],
    features: [
      'Real-time biometric monitoring',
      'AI health insights & predictions',
      'Medication reminders & tracking',
      'Telemedicine integration',
      'Wearable device sync',
      'HIPAA-compliant data handling',
    ],
  },
  '2': {
    id: 2,
    title: 'RetailFlow ERP',
    category: 'Enterprise Software',
    client: 'MegaMart Pakistan',
    emoji: '🏪',
    color: '#FFB6C1',
    highlight: '#E8789A',
    duration: '8 months',
    team: '6 developers',
    impact: '3x operational efficiency',
    challenge: 'MegaMart operated 15 branches across Pakistan with disconnected systems for inventory, HR, finance, and sales. Manual processes caused errors, delays, and data inconsistencies that were costing the business millions annually.',
    solution: 'We built a comprehensive ERP system with React frontend and Node.js microservices backend. The platform unified all operations with real-time inventory sync, automated financial reporting, and a custom POS system that works offline and syncs when connected.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS RDS'],
    results: [
      '3x improvement in operational efficiency',
      'PKR 15M annual savings from error reduction',
      '99.9% system uptime across all 15 branches',
      'ROI achieved within 6 months of deployment',
    ],
    features: [
      'Multi-branch inventory management',
      'Automated financial reporting',
      'Custom POS with offline mode',
      'HR & payroll management',
      'Real-time analytics dashboard',
      'Supplier portal integration',
    ],
  },
  '3': {
    id: 3,
    title: 'EduLearn Platform',
    category: 'Web App',
    client: 'BrightFuture Academy',
    emoji: '📚',
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    duration: '6 months',
    team: '5 developers',
    impact: '10,000+ enrolled students',
    challenge: 'BrightFuture Academy needed to transition from physical classrooms to a scalable digital learning platform that could handle live classes, self-paced courses, and automated assessments for thousands of concurrent students.',
    solution: 'We created a Next.js-powered e-learning platform with WebRTC for live classes, AI-generated quizzes, progress tracking, and a certificate management system. The platform was built to handle 10,000+ concurrent users with seamless video streaming.',
    tech: ['Next.js', 'MongoDB', 'WebRTC', 'AWS', 'TensorFlow', 'Stripe'],
    results: [
      '10,000+ enrolled students in first semester',
      '92% course completion rate (industry avg: 15%)',
      '$500K revenue generated in year one',
      'Partnership with 20+ universities',
    ],
    features: [
      'Live interactive classes (WebRTC)',
      'AI-generated quizzes & assessments',
      'Progress tracking & analytics',
      'Certificate management system',
      'Subscription & payment integration',
      'Mobile-responsive design',
    ],
  },
};

// Fill in remaining case studies
for (let i = 4; i <= 8; i++) {
  caseStudies[i.toString()] = {
    id: i,
    title: ['LogiTrack', 'FinPulse Dashboard', 'AgroSmart', 'StyleHub', 'TaskForce'][i - 4],
    category: ['Mobile App', 'Web App', 'Enterprise Software', 'Web App', 'Mobile App'][i - 4],
    client: ['SwiftFreight Ltd.', 'CapitalFirst Bank', 'GreenFields Agri', 'Trendy Fashion PK', 'BuildRight Construction'][i - 4],
    emoji: ['🚚', '💹', '🌾', '👗', '🏗️'][i - 4],
    color: i % 2 === 0 ? '#A8D8EA' : '#FFB6C1',
    highlight: i % 2 === 0 ? '#5BA4CF' : '#E8789A',
    duration: ['4 months', '7 months', '9 months', '5 months', '3 months'][i - 4],
    team: ['3 developers', '5 developers', '7 developers', '4 developers', '3 developers'][i - 4],
    impact: ['200+ drivers tracked', '$2M+ tracked daily', '30% yield increase', '500% sales growth', '40% faster delivery'][i - 4],
    challenge: 'The client faced significant operational challenges with their existing manual processes and disconnected systems, requiring a modern digital transformation solution.',
    solution: 'We delivered a custom-built solution tailored to the client\'s specific needs, leveraging cutting-edge technology to solve their core challenges.',
    tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
    results: [
      'Significant improvement in operational efficiency',
      'Measurable business impact within 3 months',
      'High user adoption rate (90%+)',
      'Positive ROI demonstrated',
    ],
    features: [
      'Custom dashboard & analytics',
      'Real-time data processing',
      'Mobile-responsive design',
      'API integrations',
      'Automated reporting',
      'User management system',
    ],
  };
}

const CaseStudy = () => {
  const { id } = useParams<{ id: string }>();
  const study = id ? caseStudies[id] : null;

  if (!study) {
    return (
      <main className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Case Study Not Found</h2>
          <Link to="/portfolio" className="gradient-text font-semibold">Back to Portfolio</Link>
        </div>
      </main>
    );
  }

  const prevId = study.id > 1 ? study.id - 1 : null;
  const nextId = study.id < 8 ? study.id + 1 : null;

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{ background: `linear-gradient(135deg, ${study.color}30, ${study.color}10)` }} />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/portfolio"
            className="inline-flex items-center gap-2 mb-8 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>

          <div className="flex items-start gap-6 mb-8">
            <div className="text-7xl">{study.emoji}</div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3"
                style={{ background: study.highlight }}>
                {study.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">{study.title}</h1>
              <p className="text-gray-500">Client: <span className="font-semibold text-gray-700">{study.client}</span></p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: <Clock size={16} />, label: 'Duration', value: study.duration },
              { icon: <Users size={16} />, label: 'Team Size', value: study.team },
              { icon: <BarChart size={16} />, label: 'Key Impact', value: study.impact },
            ].map((stat, i) => (
              <div key={i} className="glass rounded-2xl p-4 text-center">
                <div className="flex items-center justify-center gap-1 text-gray-400 text-xs mb-2">
                  <span style={{ color: study.highlight }}>{stat.icon}</span>
                  {stat.label}
                </div>
                <p className="font-bold text-gray-800 text-sm">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              {/* Challenge */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  The <span className="gradient-text">Challenge</span>
                </h2>
                <p className="text-gray-600 leading-relaxed">{study.challenge}</p>
              </div>

              {/* Solution */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Our <span className="gradient-text">Solution</span>
                </h2>
                <p className="text-gray-600 leading-relaxed">{study.solution}</p>
              </div>

              {/* Results */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  The <span className="gradient-text">Results</span>
                </h2>
                <div className="space-y-3">
                  {study.results.map((result, i) => (
                    <div key={i} className="flex items-start gap-3 glass rounded-xl p-3">
                      <CheckCircle size={18} className="shrink-0 mt-0.5" style={{ color: study.highlight }} />
                      <p className="text-gray-700 text-sm">{result}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Tech Stack */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-bold text-gray-800 mb-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {study.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                      style={{ background: `${study.color}40`, color: study.highlight }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="glass rounded-2xl p-6">
                <h3 className="font-bold text-gray-800 mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {study.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: study.highlight }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="rounded-2xl p-6 text-center"
                style={{ background: `linear-gradient(135deg, ${study.color}40, ${study.color}20)` }}>
                <p className="text-sm font-semibold text-gray-700 mb-3">Need a similar solution?</p>
                <Link to="/contact"
                  className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
                  style={{ background: `linear-gradient(135deg, ${study.highlight}, #E8789A)` }}>
                  Start Your Project <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-16 flex items-center justify-between border-t border-gray-100 pt-8">
            {prevId ? (
              <Link to={`/case-study/${prevId}`}
                className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors">
                <ArrowLeft size={16} /> Previous Project
              </Link>
            ) : <div />}
            {nextId ? (
              <Link to={`/case-study/${nextId}`}
                className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors">
                Next Project <ArrowRight size={16} />
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </main>
  );
};

export default CaseStudy;

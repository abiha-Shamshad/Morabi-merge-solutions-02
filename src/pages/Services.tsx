import { Code2, Smartphone, Globe, Database, Cloud, Brush, Shield, BarChart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../store/ThemeContext';

const services = [
  {
    icon: <Code2 size={36} />,
    title: 'Custom Software Development',
    description: 'We build tailor-made software solutions designed to solve your unique business challenges. From enterprise systems to startup MVPs, our team delivers scalable, maintainable code.',
    features: ['Enterprise Applications', 'ERP/CRM Systems', 'API Development', 'Microservices Architecture'],
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    badge: 'Most Popular',
  },
  {
    icon: <Smartphone size={36} />,
    title: 'Mobile App Creation',
    description: 'Native iOS and Android apps, as well as cross-platform solutions using Flutter and React Native. We craft mobile experiences that users love and businesses rely on.',
    features: ['iOS & Android', 'Flutter/React Native', 'UI/UX Excellence', 'App Store Optimization'],
    color: '#FFB6C1',
    highlight: '#E8789A',
    badge: null,
  },
  {
    icon: <Globe size={36} />,
    title: 'Web Development',
    description: 'Responsive, lightning-fast web applications built with modern frameworks. From landing pages to complex web platforms, we deliver exceptional digital experiences.',
    features: ['React/Vue/Next.js', 'E-commerce', 'PWA', 'Real-time Applications'],
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    badge: null,
  },
  {
    icon: <Database size={36} />,
    title: 'Database Architecture',
    description: 'Robust database design and optimization for peak performance. We architect data solutions that scale with your business needs.',
    features: ['SQL & NoSQL', 'Data Modeling', 'Performance Tuning', 'Migration Services'],
    color: '#FFB6C1',
    highlight: '#E8789A',
    badge: null,
  },
  {
    icon: <Cloud size={36} />,
    title: 'Cloud Solutions',
    description: 'Deploy, scale, and manage your applications in the cloud. We leverage AWS, GCP, and Azure to build resilient, cost-efficient infrastructure.',
    features: ['AWS/GCP/Azure', 'DevOps & CI/CD', 'Containerization', 'Auto-scaling'],
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    badge: null,
  },
  {
    icon: <Brush size={36} />,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that convert users. Our design process combines aesthetics with usability to create unforgettable digital experiences.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    color: '#FFB6C1',
    highlight: '#E8789A',
    badge: null,
  },
  {
    icon: <Shield size={36} />,
    title: 'Security & QA',
    description: 'Comprehensive testing and security auditing to ensure your software is bulletproof. We protect your digital assets and users.',
    features: ['Penetration Testing', 'Code Audits', 'Automated Testing', 'GDPR Compliance'],
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    badge: null,
  },
  {
    icon: <BarChart size={36} />,
    title: 'Analytics & BI',
    description: 'Transform raw data into actionable insights. We build custom dashboards and analytics platforms that help you make data-driven decisions.',
    features: ['Custom Dashboards', 'Data Visualization', 'Reporting Tools', 'Predictive Analytics'],
    color: '#FFB6C1',
    highlight: '#E8789A',
    badge: null,
  },
];

const process = [
  { step: '01', title: 'Discovery', desc: 'We deep-dive into your requirements, business goals, and technical constraints.' },
  { step: '02', title: 'Planning', desc: 'Architecture design, tech stack selection, and project roadmap creation.' },
  { step: '03', title: 'Development', desc: 'Agile sprints with continuous delivery and transparent communication.' },
  { step: '04', title: 'Testing', desc: 'Rigorous QA, user testing, and performance optimization.' },
  { step: '05', title: 'Launch', desc: 'Smooth deployment with monitoring and post-launch support.' },
  { step: '06', title: 'Support', desc: 'Ongoing maintenance, updates, and feature enhancements.' },
];

const Services = () => {
  const { isDark } = useTheme();

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 orb float-animation"
          style={{ background: isDark ? 'radial-gradient(circle, rgba(126,200,227,0.2), transparent)' : 'radial-gradient(circle, #A8D8EA, transparent)', opacity: isDark ? 0.2 : 0.4 }} />
        <div className="absolute bottom-0 right-0 w-64 h-64 orb float-animation-2"
          style={{ background: isDark ? 'radial-gradient(circle, rgba(244,143,177,0.2), transparent)' : 'radial-gradient(circle, #FFB6C1, transparent)', opacity: isDark ? 0.2 : 0.4 }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-6 text-white"
            style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
            OUR SERVICES
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            Comprehensive <span className="gradient-text">Digital Solutions</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From ideation to deployment, we provide end-to-end development services
            that transform your vision into powerful digital products.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="service-card glass rounded-3xl p-8 relative overflow-hidden group"
              >
                {service.badge && (
                  <div className="absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
                    {service.badge}
                  </div>
                )}
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20"
                  style={{ background: `radial-gradient(circle, ${service.color}, transparent)` }} />

                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: `${service.color}40`, color: service.highlight }}>
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((f, j) => (
                    <span key={j}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium"
                      style={{ background: `${service.color}30`, color: service.highlight }}>
                      {f}
                    </span>
                  ))}
                </div>

                <Link to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                  style={{ color: service.highlight }}>
                  Get Started <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 relative" style={{ background: isDark ? 'linear-gradient(180deg, #0D1B2A 0%, #1a1028 100%)' : 'linear-gradient(180deg, #F0F8FF 0%, #FFF0F5 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Our <span className="gradient-text">Process</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A battle-tested development process that ensures quality delivery every time.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((p, i) => (
              <div key={i} className="card-3d glass rounded-3xl p-6 text-center relative overflow-hidden group">
                <div className="text-5xl font-black mb-4 opacity-10 gradient-text">{p.step}</div>
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-sm"
                  style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
                  {p.step}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Ready to Start Your <span className="gradient-text">Project?</span>
          </h2>
          <p className="text-gray-500 mb-8">
            Let's discuss your requirements and find the perfect solution for your business.
          </p>
          <Link to="/contact"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
            Start a Conversation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Services;

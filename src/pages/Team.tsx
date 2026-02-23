import { Github, Linkedin, Code, Server, Crown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const teamMembers = [
  {
    name: 'Syed Mohsin Abbas',
    role: 'CEO & Co-Founder',
    roleType: 'Leadership',
    icon: <Crown size={20} />,
    bio: 'Visionary leader with a passion for building products that change how businesses operate. Mohsin drives strategic growth and ensures every project exceeds client expectations.',
    skills: ['Product Strategy', 'Business Development', 'Team Leadership', 'Agile Management'],
    github: 'https://github.com/mohsinabbas2263',
    linkedin: 'https://www.linkedin.com/in/syed-mohsin-abbas/',
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    emoji: '👔',
  },
  {
    name: 'Abiha Shamshad',
    role: 'Backend Developer',
    roleType: 'Engineering',
    icon: <Server size={20} />,
    bio: 'Backend architect who builds the engine that powers our applications. Abiha specializes in scalable APIs, microservices, and database optimization that keeps products running at peak performance.',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'REST APIs', 'Microservices', 'AWS'],
    github: 'https://github.com/abiha-Shamshad',
    linkedin: 'https://www.linkedin.com/in/abiha-shamshad-0713aa33b/',
    color: '#FFB6C1',
    highlight: '#E8789A',
    emoji: '💻',
  },
  {
    name: 'Rabail Butt',
    role: 'Frontend Developer',
    roleType: 'Engineering',
    icon: <Code size={20} />,
    bio: 'Creative frontend engineer who transforms designs into pixel-perfect, highly interactive user interfaces. Rabail\'s code brings life to every project with smooth animations and exceptional UX.',
    skills: ['React', 'TypeScript', 'CSS/Tailwind', 'Next.js', 'Flutter', 'UI Animations'],
    github: 'https://github.com/RabailB',
    linkedin: 'https://www.linkedin.com/in/rabail-butt-690035391/',
    color: '#A8D8EA',
    highlight: '#5BA4CF',
    emoji: '🎨',
  },
];

const Team = () => {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 orb float-animation"
          style={{ background: 'radial-gradient(circle, #A8D8EA, transparent)', opacity: 0.4 }} />
        <div className="absolute bottom-0 right-0 w-64 h-64 orb float-animation-2"
          style={{ background: 'radial-gradient(circle, #FFB6C1, transparent)', opacity: 0.4 }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-6 text-white"
            style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
            MEET THE TEAM
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            The Minds Behind <span className="gradient-text">Morabi Merge</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            A passionate team of builders, thinkers, and creators united by the goal of
            crafting world-class digital experiences.
          </p>
        </div>
      </section>

      {/* Team Cards */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="team-card glass rounded-3xl overflow-hidden">
                {/* Card Top / Avatar Area */}
                <div
                  className="relative h-52 flex flex-col items-center justify-center overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${member.color}50, ${member.color}20)` }}
                >
                  <div className="absolute inset-0 opacity-30"
                    style={{ background: `radial-gradient(circle at 50% 80%, ${member.highlight}40, transparent 70%)` }} />
                  {/* Avatar Circle */}
                  <div
                    className="w-28 h-28 rounded-full flex items-center justify-center text-5xl mb-3 relative z-10 shadow-xl"
                    style={{ background: `linear-gradient(135deg, ${member.color}, ${member.highlight}80)` }}
                  >
                    {member.emoji}
                  </div>
                  {/* Role Badge */}
                  <span className="relative z-10 px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: `${member.highlight}dd` }}>
                    {member.roleType}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span style={{ color: member.highlight }}>{member.icon}</span>
                    <span className="text-sm font-medium" style={{ color: member.highlight }}>{member.role}</span>
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{member.bio}</p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {member.skills.map((skill, j) => (
                      <span key={j}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium"
                        style={{ background: `${member.color}40`, color: member.highlight }}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105"
                      style={{ background: '#1a2332', color: 'white' }}
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105"
                      style={{ background: '#0A66C2', color: 'white' }}
                    >
                      <Linkedin size={16} />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 relative" style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(168, 216, 234, 0.1) 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our <span className="gradient-text">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: '🚀', title: 'Innovation First', desc: 'We push boundaries and embrace new technologies to deliver forward-thinking solutions.' },
              { emoji: '🤝', title: 'Client Partnership', desc: 'Your success is our success. We work as an extension of your team.' },
              { emoji: '⚡', title: 'Agile Delivery', desc: 'Fast iterations, transparent communication, and on-time delivery every time.' },
              { emoji: '🔐', title: 'Quality & Security', desc: 'Every line of code is crafted with quality and security in mind.' },
            ].map((v, i) => (
              <div key={i} className="card-3d glass rounded-3xl p-6 text-center">
                <div className="text-4xl mb-4">{v.emoji}</div>
                <h3 className="font-bold text-gray-800 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Want to <span className="gradient-text">Work With Us?</span>
          </h2>
          <p className="text-gray-500 mb-8">We're always open to collaborating on exciting new projects.</p>
          <Link to="/contact"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}>
            Get in Touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Team;

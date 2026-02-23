import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, MessageSquare, Linkedin, Github } from 'lucide-react';

const contactInfo = [
  {
    icon: <Mail size={22} />,
    title: 'Email Us',
    details: 'info@morabimerge.com',
    sub: 'We reply within 24 hours',
    color: '#5BA4CF',
    bg: '#A8D8EA',
  },
  {
    icon: <Phone size={22} />,
    title: 'Call Us',
    details: '+92 300 0000000',
    sub: 'Mon–Fri, 9am – 6pm PKT',
    color: '#E8789A',
    bg: '#FFB6C1',
  },
  {
    icon: <MapPin size={22} />,
    title: 'Our Location',
    details: 'Lahore, Pakistan',
    sub: 'Available for global projects',
    color: '#5BA4CF',
    bg: '#A8D8EA',
  },
];

const projectTypes = [
  'Mobile App (iOS/Android)',
  'Custom Software',
  'Web Development',
  'UI/UX Design',
  'API Integration',
  'Cloud Solutions',
  'Other',
];

const budgetRanges = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $50,000',
  '$50,000+',
  'Not sure yet',
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectType: '',
    budget: '',
    timeline: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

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
            GET IN TOUCH
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-6">
            Let's Build Something <span className="gradient-text">Together</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Ready to start your project? Tell us about your vision and we'll get back to you 
            within 24 hours with a tailored proposal.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {contactInfo.map((info, i) => (
              <div key={i} className="card-3d glass rounded-2xl p-6 text-center">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${info.bg}40`, color: info.color }}
                >
                  {info.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{info.title}</h3>
                <p className="font-medium text-sm mb-1" style={{ color: info.color }}>{info.details}</p>
                <p className="text-xs text-gray-400">{info.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="py-8 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Why Choose Us */}
              <div className="glass rounded-3xl p-6">
                <h3 className="font-bold text-gray-800 mb-4 text-lg">Why Work With Us?</h3>
                {[
                  { icon: <Clock size={16} />, text: 'Fast turnaround & timely delivery' },
                  { icon: <CheckCircle size={16} />, text: 'Transparent development process' },
                  { icon: <MessageSquare size={16} />, text: 'Dedicated project communication' },
                  { icon: <CheckCircle size={16} />, text: 'Post-launch support & maintenance' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3">
                    <span className="mt-0.5 shrink-0" style={{ color: '#5BA4CF' }}>{item.icon}</span>
                    <p className="text-sm text-gray-600">{item.text}</p>
                  </div>
                ))}
              </div>

              {/* Team Links */}
              <div className="glass rounded-3xl p-6">
                <h3 className="font-bold text-gray-800 mb-4 text-lg">Connect With Our Team</h3>
                {[
                  { name: 'Mohsin Abbas', role: 'CEO', github: 'https://github.com/mohsinabbas', linkedin: 'https://linkedin.com/in/mohsinabbas', emoji: '👔' },
                  { name: 'Abiha Shamshad', role: 'Backend Dev', github: 'https://github.com/abihashamshad', linkedin: 'https://linkedin.com/in/abihashamshad', emoji: '💻' },
                  { name: 'Rabail Mehboob', role: 'Frontend Dev', github: 'https://github.com/rabailmehboob', linkedin: 'https://linkedin.com/in/rabailmehboob', emoji: '🎨' },
                ].map((member, i) => (
                  <div key={i} className="flex items-center gap-3 mb-4 last:mb-0">
                    <span className="text-2xl">{member.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 text-sm truncate">{member.name}</p>
                      <p className="text-xs text-gray-400">{member.role}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <a href={member.github} target="_blank" rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                        style={{ background: '#1a233220', color: '#1a2332' }}>
                        <Github size={14} />
                      </a>
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                        style={{ background: '#0A66C220', color: '#0A66C2' }}>
                        <Linkedin size={14} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="glass rounded-3xl p-12 text-center">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl"
                    style={{ background: 'linear-gradient(135deg, #A8D8EA, #FFB6C1)' }}>
                    ✅
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">Message Received!</h2>
                  <p className="text-gray-500 mb-6">
                    Thank you for reaching out. We'll review your project details and 
                    get back to you within 24 hours with a personalized proposal.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-primary px-6 py-3 rounded-full font-semibold text-white"
                    style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 space-y-5">
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Project Inquiry Form</h2>
                  <p className="text-gray-500 text-sm mb-6">Fill out the details below and we'll craft a custom proposal for you.</p>

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                      <input
                        type="text" name="name" required
                        value={formData.name} onChange={handleChange}
                        placeholder="e.g. Ahmed Khan"
                        className="input-styled w-full px-4 py-3 rounded-xl outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <input
                        type="email" name="email" required
                        value={formData.email} onChange={handleChange}
                        placeholder="you@company.com"
                        className="input-styled w-full px-4 py-3 rounded-xl outline-none text-sm"
                      />
                    </div>
                  </div>

                  {/* Company + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                      <input
                        type="text" name="company"
                        value={formData.company} onChange={handleChange}
                        placeholder="Your Company (optional)"
                        className="input-styled w-full px-4 py-3 rounded-xl outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                      <input
                        type="tel" name="phone"
                        value={formData.phone} onChange={handleChange}
                        placeholder="+92 300 0000000"
                        className="input-styled w-full px-4 py-3 rounded-xl outline-none text-sm"
                      />
                    </div>
                  </div>

                  {/* Project Type + Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Project Type *</label>
                      <select
                        name="projectType" required
                        value={formData.projectType} onChange={handleChange}
                        className="input-styled w-full px-4 py-3 rounded-xl outline-none text-sm appearance-none cursor-pointer"
                      >
                        <option value="">Select project type</option>
                        {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                      <select
                        name="budget"
                        value={formData.budget} onChange={handleChange}
                        className="input-styled w-full px-4 py-3 rounded-xl outline-none text-sm appearance-none cursor-pointer"
                      >
                        <option value="">Select budget range</option>
                        {budgetRanges.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Desired Timeline</label>
                    <input
                      type="text" name="timeline"
                      value={formData.timeline} onChange={handleChange}
                      placeholder="e.g. 3 months, ASAP, flexible..."
                      className="input-styled w-full px-4 py-3 rounded-xl outline-none text-sm"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Description *</label>
                    <textarea
                      name="message" required rows={5}
                      value={formData.message} onChange={handleChange}
                      placeholder="Tell us about your project, goals, features you need, and any other important details..."
                      className="input-styled w-full px-4 py-3 rounded-xl outline-none text-sm resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-70"
                    style={{ background: 'linear-gradient(135deg, #5BA4CF, #E8789A)' }}
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Project Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;

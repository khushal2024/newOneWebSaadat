import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  ExternalLink,
  Code,
  Smartphone,
  Database,
  Cloud,
  Shield,
  Award,
  Calendar,
  ChevronRight,
  Menu,
  X,
  Download
} from 'lucide-react';

interface Project {
  name: string;
  description: string;
  technologies: string[];
  category: string;
}

interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
  current?: boolean;
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const projects: Project[] = [
    {
      name: "RentWee App",
      description: "Property rental platform with advanced search, booking system, and real-time notifications using Supabase backend.",
      technologies: ["Flutter", "Supabase", "REST APIs", "Firebase Auth"],
      category: "Real Estate"
    },
    {
      name: "Health Care App",
      description: "Blood donation and healthcare platform connecting donors with recipients, featuring location-based matching.",
      technologies: ["Flutter", "Firebase", "Google Maps API", "Push Notifications"],
      category: "Healthcare"
    },
    {
      name: "AI Chatbot & Translator",
      description: "NLP-powered chatbot with multi-language translation capabilities and intelligent conversation handling.",
      technologies: ["Flutter", "AI/ML APIs", "NLP", "REST Integration"],
      category: "AI/ML"
    },
    {
      name: "IoT Sensor Data App",
      description: "Real-time IoT data visualization dashboard with live charts, alerts, and device management.",
      technologies: ["Flutter", "WebSockets", "Real-time DB", "Charts"],
      category: "IoT"
    },
    {
      name: "Vault App",
      description: "Secure mobile lock application with biometric authentication and encrypted data storage.",
      technologies: ["Flutter", "Biometrics", "Encryption", "Secure Storage"],
      category: "Security"
    },
    {
      name: "Beauty Connect App",
      description: "Salon booking platform with service scheduling, payment integration, and customer reviews.",
      technologies: ["Flutter", "Stripe", "Calendar APIs", "Rating System"],
      category: "Lifestyle"
    }
  ];

  const experiences: Experience[] = [
    {
      title: "Chief Business Officer (CBO) & Developer",
      company: "Logic Loomer Pvt Ltd",
      period: "2025",
      current: true,
      description: [
        "Founded software company providing mobile app solutions across multiple domains",
        "Led development of AI, fintech, healthcare, and productivity applications",
        "Managed client relationships and project delivery with focus on quality and timelines",
        "Built scalable team structure and established development best practices"
      ]
    },
    {
      title: "Mobile Application Developer",
      company: "Xenova Soft",
      period: "2022 – 2023",
      description: [
        "Developed scalable Flutter applications with Firebase and Supabase backends",
        "Implemented MVVM architecture and Clean Code practices in team environment",
        "Integrated real-time features using WebSockets and push notifications",
        "Collaborated with cross-functional teams to deliver high-performance applications"
      ]
    },
    {
      title: "Flutter Developer (Freelance)",
      company: "Upwork & Fiverr",
      period: "2021 – Present",
      description: [
        "Successfully delivered 20+ projects for global clients across diverse domains",
        "Maintained 100% client satisfaction with timely delivery and clean code",
        "Published multiple applications to Google Play Store and Apple App Store",
        "Specialized in healthcare, AI, IoT, finance, and lifestyle applications"
      ]
    }
  ];

  const skills = [
    { category: "Mobile Development", items: ["Flutter", "Dart", "Swift", "Kotlin"], icon: <Smartphone className="w-6 h-6" /> },
    { category: "State Management", items: ["GetX", "Provider", "Riverpod", "BLoC"], icon: <Code className="w-6 h-6" /> },
    { category: "Backend & Databases", items: ["Firebase", "Supabase", "Node.js", "SQLite"], icon: <Database className="w-6 h-6" /> },
    { category: "Cloud & Services", items: ["Firebase Cloud", "Supabase Functions", "REST APIs", "WebSockets"], icon: <Cloud className="w-6 h-6" /> },
    { category: "Security & Auth", items: ["Firebase Auth", "OAuth2", "Biometrics", "Encryption"], icon: <Shield className="w-6 h-6" /> },
    { category: "Tools & Architecture", items: ["Clean Architecture", "MVVM", "Git", "Postman"], icon: <Award className="w-6 h-6" /> }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom > 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Saadat Zaman
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeSection === item.toLowerCase()
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="block">Saadat Zaman</span>
              <span className="block text-2xl md:text-3xl font-normal mt-2 text-blue-200">
                Mobile App Developer
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Building exceptional cross-platform mobile experiences with 4+ years of Flutter expertise
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <a href="mailto:saadatzaman92@gmail.com" className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
                saadatzaman92@gmail.com
              </a>
              <a href="tel:+923149075089" className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
                +92 314 9075089
              </a>
              <a href="mailto:saadat@logicloomer.org" className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors">
                <ExternalLink className="w-5 h-5" />
                saadat@logicloomer.org
              </a>
            </div>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Highly skilled and results-driven Flutter Developer with over 4 years of experience in building 
              cross-platform mobile applications. I specialize in creating scalable apps across diverse domains 
              including healthcare, fintech, IoT, AI, and lifestyle applications.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              As the Chief Business Officer (CBO) of Logic Loomer Pvt Ltd, I combine technical expertise with 
              business acumen to deliver exceptional mobile solutions. My experience spans from freelancing 
              on platforms like Upwork and Fiverr to working with established software companies.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">20+ Projects</h3>
                <p className="text-gray-600">Successfully delivered to global clients</p>
              </div>
              <div className="text-center">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">4+ Years</h3>
                <p className="text-gray-600">Professional development experience</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ExternalLink className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">App Stores</h3>
                <p className="text-gray-600">Published apps on Google Play & App Store</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    {skill.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900">{skill.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, itemIndex) => (
                    <span
                      key={itemIndex}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Professional Experience</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            {experiences.map((experience, index) => (
              <div key={index} className="relative pl-8 pb-12 last:pb-0">
                <div className="absolute left-0 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                <div className="absolute left-2 top-4 w-0.5 bg-gray-300 h-full last:hidden"></div>
                
                <div className="bg-gray-50 p-6 rounded-lg ml-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{experience.title}</h3>
                    {experience.current && (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex items-center text-blue-600 font-medium mb-3">
                    <span className="mr-2">{experience.company}</span>
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{experience.period}</span>
                  </div>
                  <ul className="space-y-2">
                    {experience.description.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start text-gray-700">
                        <ChevronRight className="w-4 h-4 text-blue-600 mt-1 mr-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Additional projects include: VPN App, Weather App, BMI Calculator, Med Alert, Alarm App, 
              Quotes App, and multiple Quran & Islamic applications with multi-language support.
            </p>
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Education</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-blue-600 pl-6">
                  <h3 className="font-semibold text-gray-900">B.Sc. Computer Software Engineering</h3>
                  <p className="text-blue-600">UET Mardan (Final Year)</p>
                </div>
                <div className="border-l-4 border-gray-300 pl-6">
                  <h3 className="font-semibold text-gray-900">F.Sc. Pre-Engineering</h3>
                  <p className="text-gray-600">The Peace College, Mardan</p>
                </div>
                <div className="border-l-4 border-gray-300 pl-6">
                  <h3 className="font-semibold text-gray-900">Matriculation (Science)</h3>
                  <p className="text-gray-600">Oriental Public School, Mardan</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Certifications</h2>
              <div className="space-y-4">
                {[
                  { name: "Cybersecurity", provider: "StationX" },
                  { name: "Mobile App Development", provider: "Udemy" },
                  { name: "Graphics Designing", provider: "DigiSkills" },
                  { name: "UI/UX Design", provider: "Independent Training" }
                ].map((cert, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                    <p className="text-gray-600">{cert.provider}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-900 to-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-xl text-blue-200 max-w-2xl mx-auto">
              Ready to bring your mobile app idea to life? Let's discuss your project and create something amazing together.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <a href="mailto:saadatzaman92@gmail.com" className="text-blue-200 hover:text-white transition-colors">
                saadatzaman92@gmail.com
              </a>
            </div>
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <a href="tel:+923149075089" className="text-blue-200 hover:text-white transition-colors">
                +92 314 9075089
              </a>
            </div>
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="w-8 h-8" />
              </div>
              <h3 className="font-semibold mb-2">Company Site</h3>
              <a href="https://logicloomer.org" className="text-blue-200 hover:text-white transition-colors">
                www.logicloomer.org
              </a>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-blue-200 mb-6">
              Available for freelance projects, full-time opportunities, and consulting services.
            </p>
            <div className="flex justify-center space-x-6">
              {/* <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Download CV
              </button> */}
              {/* <a 
                href="mailto:saadatzaman92@gmail.com"
                className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Send Message
              </a> */}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2025 Saadat Zaman. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
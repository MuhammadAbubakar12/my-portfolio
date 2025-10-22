import React, { useState, useEffect } from 'react';

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleDownloadCV = () => {

    const a = document.createElement('a');
    a.href = "/cv/Muhammad-Abubakar-CV.pdf";
    a.download = 'Muhammad_Abubakar_CV.pdf';
    a.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been received. I'll get back to you soon.`);
    setFormData({ name: '', email: '', message: '' });
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const skills = {
    cloud: ['AWS EMR', 'AWS Glue', 'AWS Athena', 'AWS Step Functions', 'AWS S3', 'AWS Redshift', 'AWS RDS', 'DynamoDB', 'CloudWatch'],
    bigData: ['PySpark', 'Databricks', 'Oracle Data Integrator', 'Medallion Architecture', 'Delta Lake'],
    databases: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'DynamoDB'],
    programming: ['Python', 'SQL', 'PL/SQL', 'Shell Scripting'],
    tools: ['Stonebranch', 'Postman', 'Toad', 'Oracle WebLogic']
  };

  const experiences = [
    {
      title: 'Senior Data Engineer',
      company: 'Techlogix',
      location: 'Lahore, Pakistan',
      period: 'Dec 2021 – Present',
      highlights: [
        'Designed and deployed scalable ETL pipelines using AWS S3, Databricks, and PySpark, reducing Databricks costs by 25%',
        'Architected data warehousing solutions on AWS, integrating structured and unstructured data sources',
        'Automated complex workflows using shell scripting and Stonebranch, improving efficiency by 30%',
        'Managed petabyte-scale healthcare data for Blue Cross Blue Shield (BCBS)',
        'Collaborated with compliance teams to implement TBAML/KYC frameworks'
      ]
    },
    {
      title: 'Software Engineer',
      company: 'Hypoters',
      location: 'Remote',
      period: 'Oct 2020 – Nov 2021',
      highlights: [
        'Developed RESTful APIs using Node.js and MongoDB for real-time data access',
        'Optimized MySQL databases for performance and scalability'
      ]
    }
  ];

  const projects = [
    {
      title: 'AWS-Based Data Pipeline Optimization',
      company: 'Techlogix',
      period: '2023–2024',
      description: 'Built PySpark-powered ETL pipelines on AWS EMR to process large-scale financial data',
      highlights: [
        'Improved throughput by 40% using optimized PySpark jobs',
        'Leveraged AWS Glue for metadata management and Athena for querying',
        'Implemented AWS Step Functions for workflow orchestration'
      ],
      tech: ['AWS EMR', 'PySpark', 'AWS Glue', 'Athena', 'Step Functions']
    },
    {
      title: 'Cloud Data Warehouse for BCBS',
      company: 'Techlogix',
      period: '2022–2023',
      description: 'Architected petabyte-scale data pipeline processing 50M+ daily records',
      highlights: [
        'Reduced costs by 25% via Delta Lake optimizations',
        'Implemented Medallion Architecture on S3',
        'Automated 30+ workflows using Step Functions and Lambda',
        'Enforced HIPAA compliance through IAM policies and KMS encryption'
      ],
      tech: ['AWS EMR', 'PySpark', 'S3', 'Delta Lake', 'Lambda']
    },
    {
      title: 'Real-Time Trade Monitoring',
      company: 'Techlogix',
      period: '2023–Present',
      description: 'Designed data models and ETL architecture for trade-related red flags',
      highlights: [
        'Built transformation pipelines for normalized trade data',
        'Integrated CBS APIs for data updates via RESTful services',
        'Led production rollout and provided L2 support'
      ],
      tech: ['ETL', 'RESTful APIs', 'Data Modeling']
    },
    {
      title: 'FCCM Implementation & Customization',
      company: 'Techlogix',
      period: 'Feb 2022 – May 2023',
      description: 'Built custom ETL workflows in ODI 12c to support TBAML scenarios',
      highlights: [
        'Defined data mappings for AML detection',
        'Developed DIS files for FCCM engine ingestion',
        'Automated batch executions via shell scripting'
      ],
      tech: ['ODI 12c', 'SQL Server', 'Shell Scripting']
    }
  ];

  const testimonials = [
    {
      name: 'Muhammad Arif Javed',
      role: 'Director at Techlogix',
      text: 'Muhammad is an exceptional data engineer who consistently delivers high-quality solutions. His expertise in AWS and PySpark has been invaluable to our team.',
      rating: 5
    },
    {
      name: 'Muneeb Afzal',
      role: 'Lead Data Architect',
      text: 'Working with Muhammad has been a pleasure. His ability to optimize complex data pipelines and reduce costs is remarkable. Highly recommended!',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Manager',
      text: 'Muhammad brings both technical excellence and great communication skills. He understands business requirements and translates them into efficient data solutions.',
      rating: 5
    }
  ];

  const blogPosts = [
    {
      title: 'Optimizing AWS EMR for Large-Scale Data Processing',
      excerpt: 'Learn how to reduce costs and improve performance in your AWS EMR clusters using proven optimization techniques.',
      date: 'Jan 15, 2024',
      readTime: '8 min read',
      category: 'AWS'
    },
    {
      title: 'Building Scalable ETL Pipelines with PySpark',
      excerpt: 'A comprehensive guide to designing and implementing production-ready ETL pipelines using PySpark and best practices.',
      date: 'Dec 20, 2023',
      readTime: '12 min read',
      category: 'Big Data'
    },
    {
      title: 'Data Governance in Cloud Environments',
      excerpt: 'Explore strategies for implementing robust data governance frameworks in AWS cloud environments.',
      date: 'Nov 8, 2023',
      readTime: '10 min read',
      category: 'Data Governance'
    }
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white dark:bg-gray-900 shadow-lg z-50 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                  MA
                </div>
                <span className="text-xl font-bold text-gray-900 dark:text-white">Muhammad Abubakar</span>
              </div>

              <div className="hidden md:flex space-x-8">
                {['home', 'about', 'skills', 'experience', 'projects', 'testimonials', 'blog', 'contact'].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`capitalize text-sm font-medium transition-colors ${activeSection === section
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                      }`}
                  >
                    {section}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full text-sm font-medium mb-4">
                  👋 Welcome to my portfolio
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
                  Muhammad Abubakar
                </h1>
                <h2 className="text-3xl md:text-4xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-8 pb-1 leading-relaxed">
                  Senior Data Engineer
                </h2>

                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
                  Building scalable cloud-based data pipelines and transforming raw data into actionable insights. Specialized in AWS, PySpark, and Big Data technologies.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all"
                  >
                    💼 Hire Me
                  </button>
                  <button
                    onClick={handleDownloadCV}
                    className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all"
                  >
                    📄 Download CV
                  </button>
                </div>
                <div className="flex gap-6 mt-8 justify-center md:justify-start">
                  <a href="https://linkedin.com/in/muhammadabubakar12" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <span className="text-2xl">💼</span>
                  </a>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <span className="text-2xl">👨‍💻</span>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <span className="text-2xl">🐦</span>
                  </a>
                  <a href="mailto:abubakar.dataengineer@gmail.com" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <span className="text-2xl">📧</span>
                  </a>
                </div>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="relative">
                  {/* Outer glow animation */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full overflow-hidden blur-2xl opacity-30 animate-pulse"></div>

                  {/* Circular gradient border container */}
                  <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 border-8 border-white dark:border-gray-900 rounded-full w-96 h-96 md:w-80 md:h-80 shadow-2xl flex items-center justify-center overflow-hidden group">
                    <img
                      src="/images/profile.webp"
                      alt="Muhammad Abubakar"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 bg-white dark:bg-gray-900 transition-colors">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"></div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Professional Summary</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  Results-driven Senior Data Engineer with 4+ years of experience building scalable cloud-based data pipelines, ETL/ELT workflows, and data warehouses on AWS. Expertise in PySpark, AWS Glue, EMR, Athena, Step Functions, and Redshift, with a strong background in SQL/NoSQL databases.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  Proven ability to optimize data infrastructure, enforce governance, and collaborate with cross-functional teams to deliver actionable insights. Passionate about solving complex data challenges and driving business value through innovative solutions.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 dark:bg-gray-800 p-4 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">4+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
                  </div>
                  <div className="bg-purple-50 dark:bg-gray-800 p-4 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">15+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
                  </div>
                  <div className="bg-green-50 dark:bg-gray-800 p-4 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">3x</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Achiever of Month</div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-gray-800 p-4 rounded-lg">
                    <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-1">25%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Cost Reduction</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">📍</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Location</h4>
                      <p className="text-gray-600 dark:text-gray-300">Lahore, Pakistan</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">📧</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Email</h4>
                      <p className="text-gray-600 dark:text-gray-300">abubakar.dataengineer@gmail.com</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">📞</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Phone</h4>
                      <p className="text-gray-600 dark:text-gray-300">+92 335 4631993</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">🎓</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Education</h4>
                      <p className="text-gray-600 dark:text-gray-300">BSCS from NUST (2017-2021)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"></div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <span>☁️</span> Cloud Technologies
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skills.cloud.map((skill) => (
                    <div key={skill} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition-all border-2 border-blue-100 dark:border-blue-900">
                      <p className="text-center font-medium text-gray-900 dark:text-white">{skill}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <span>💾</span> Big Data & ETL
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skills.bigData.map((skill) => (
                    <div key={skill} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition-all border-2 border-purple-100 dark:border-purple-900">
                      <p className="text-center font-medium text-gray-900 dark:text-white">{skill}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <span>🗄️</span> Databases
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skills.databases.map((skill) => (
                    <div key={skill} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition-all border-2 border-green-100 dark:border-green-900">
                      <p className="text-center font-medium text-gray-900 dark:text-white">{skill}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <span>👨‍💻</span> Programming
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skills.programming.map((skill) => (
                    <div key={skill} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition-all border-2 border-yellow-100 dark:border-yellow-900">
                      <p className="text-center font-medium text-gray-900 dark:text-white">{skill}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <span>🛠️</span> Tools
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skills.tools.map((skill) => (
                    <div key={skill} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition-all border-2 border-red-100 dark:border-red-900">
                      <p className="text-center font-medium text-gray-900 dark:text-white">{skill}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20 px-4 bg-white dark:bg-gray-900 transition-colors">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">Work Experience</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"></div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{exp.title}</h3>
                      <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">{exp.company}</p>
                    </div>
                    <div className="mt-2 md:mt-0 text-right">
                      <p className="text-gray-600 dark:text-gray-300 font-medium">{exp.period}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">{exp.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-blue-600 dark:text-blue-400 mt-1">✓</span>
                        <span className="text-gray-700 dark:text-gray-300">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span>🏆</span> Achievements
              </h3>
              <div className="space-y-2">
                <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <span>⭐</span> Achiever of the Month – Techlogix (September 2022)
                </p>
                <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <span>⭐</span> Achiever of the Month – Techlogix (June 2023)
                </p>
                <p className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <span>⭐</span> Achiever of the Month – Techlogix (July 2024)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">Key Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"></div>

            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex-1">{project.title}</h3>
                    <span className="text-3xl">🚀</span>
                  </div>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">{project.company} • {project.period}</p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                  <ul className="space-y-2 mb-6">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                        <span className="text-gray-700 dark:text-gray-300 text-sm">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 px-4 bg-white dark:bg-gray-900 transition-colors">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">Testimonials</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"></div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                  <div className="border-t-2 border-gray-200 dark:border-gray-600 pt-4">
                    <p className="font-bold text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">Latest Blog Posts</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"></div>

            <div className="grid md:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                  <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
                    <span className="text-6xl">📝</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 text-xs font-medium rounded-full">
                        {post.category}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">{post.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{post.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 dark:text-gray-400">📖 {post.readTime}</span>
                      <button className="text-blue-600 dark:text-blue-400 hover:underline font-medium">Read More →</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 bg-white dark:bg-gray-900 transition-colors">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"></div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Let's Collaborate</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-8">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl">
                      📧
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Email</p>
                      <a href="mailto:abubakar.dataengineer@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                        abubakar.dataengineer@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl">
                      📞
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Phone</p>
                      <a href="tel:+923354631993" className="text-blue-600 dark:text-blue-400 hover:underline">
                        +92 335 4631993
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xl">
                      📍
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Location</p>
                      <p className="text-gray-600 dark:text-gray-300">Lahore, Pakistan</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="font-semibold text-gray-900 dark:text-white mb-4">Follow Me</p>
                  <div className="flex gap-4">
                    <a href="https://linkedin.com/in/muhammadabubakar12" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center text-white text-xl transition-colors">
                      💼
                    </a>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gray-800 hover:bg-gray-900 rounded-lg flex items-center justify-center text-white text-xl transition-colors">
                      👨‍💻
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-blue-400 hover:bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl transition-colors">
                      🐦
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all"
                  >
                    Send Message 🚀
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 dark:bg-black text-white py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    MA
                  </div>
                  <span className="text-xl font-bold">Muhammad Abubakar</span>
                </div>
                <p className="text-gray-400">Senior Data Engineer specializing in cloud-based data solutions and big data technologies.</p>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {['About', 'Skills', 'Projects', 'Contact'].map((link) => (
                    <li key={link}>
                      <button
                        onClick={() => scrollToSection(link.toLowerCase())}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Connect</h4>
                <div className="flex gap-4">
                  <a href="https://linkedin.com/in/muhammadabubakar12" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-2xl">
                    💼
                  </a>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-2xl">
                    👨‍💻
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-2xl">
                    🐦
                  </a>
                  <a href="mailto:abubakar.dataengineer@gmail.com" className="text-gray-400 hover:text-white transition-colors text-2xl">
                    📧
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
              <p>© 2024 Muhammad Abubakar. All rights reserved. Built with ❤️ using React & Tailwind CSS</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

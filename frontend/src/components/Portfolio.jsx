import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Mail, Phone, Linkedin, Github, Download, ExternalLink, ChevronDown, Menu, X } from 'lucide-react';
import { profileData, education, experience, projects, skills, certifications, interests, currentFocus } from '../mock';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold font-mono text-neutral-900">RKR</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {['home', 'projects', 'skills', 'about', 'certifications', 'contact'].map((section) => (
                <Button
                  key={section}
                  variant="ghost"
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium capitalize ${
                    activeSection === section ? 'text-neutral-900' : 'text-neutral-600'
                  }`}
                >
                  {section}
                </Button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {['home', 'projects', 'skills', 'about', 'certifications', 'contact'].map((section) => (
                <Button
                  key={section}
                  variant="ghost"
                  onClick={() => scrollToSection(section)}
                  className="w-full justify-start capitalize"
                >
                  {section}
                </Button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 text-neutral-900">
            {profileData.name}
          </h1>
          <p className="text-2xl sm:text-3xl text-neutral-600 mb-6 font-mono">
            {profileData.title}
          </p>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            {profileData.summary}
          </p>
          
          {/* Tech Keywords */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {['Python', 'Machine Learning', 'LLMs', 'NLP', 'AWS', 'TensorFlow', 'FastAPI', 'MongoDB'].map((tech) => (
              <Badge key={tech} variant="outline" className="px-3 py-1 text-sm border-neutral-300">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => scrollToSection('projects')}
              className="bg-neutral-900 hover:bg-neutral-800 text-white"
            >
              View Projects
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="border-neutral-900 text-neutral-900 hover:bg-neutral-100"
            >
              Get Resume
            </Button>
          </div>

          <div className="mt-16">
            <button
              onClick={() => scrollToSection('projects')}
              className="text-neutral-400 hover:text-neutral-600 transition-colors"
            >
              <ChevronDown className="h-8 w-8 animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-neutral-900">Technical Projects</h2>
          <p className="text-lg text-neutral-600 mb-12">
            Hands-on implementations focusing on ML systems, NLP, and production deployment
          </p>

          <div className="space-y-12">
            {projects.map((project) => (
              <Card key={project.id} className="border-neutral-200">
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2">{project.name}</CardTitle>
                      <CardDescription className="text-base">
                        {project.type} | {project.duration} | {project.status}
                      </CardDescription>
                    </div>
                    {project.github && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-sm uppercase text-neutral-700">Problem Definition</h4>
                    <p className="text-neutral-700">{project.problem}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm uppercase text-neutral-700">Approach</h4>
                    <p className="text-neutral-700">{project.approach}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm uppercase text-neutral-700">Implementation Details</h4>
                    <ul className="list-disc list-inside space-y-1 text-neutral-700">
                      {project.implementation.map((item, idx) => (
                        <li key={idx} className="text-sm">{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm uppercase text-neutral-700">Technology Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-neutral-200 text-neutral-800">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm uppercase text-neutral-700">Results & Evaluation</h4>
                    <p className="text-neutral-700">{project.results}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm uppercase text-neutral-700">Key Learnings</h4>
                    <p className="text-neutral-700">{project.learnings}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-neutral-900">Technical Skills</h2>
          <p className="text-lg text-neutral-600 mb-12">
            Core competencies in AI/ML engineering and systems development
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-neutral-200">
              <CardHeader>
                <CardTitle className="text-xl">Programming Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.languages.map((lang) => (
                    <Badge key={lang} variant="outline" className="px-3 py-1">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-neutral-200">
              <CardHeader>
                <CardTitle className="text-xl">Machine Learning & AI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.aiml.map((skill) => (
                    <Badge key={skill} variant="outline" className="px-3 py-1">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-neutral-200">
              <CardHeader>
                <CardTitle className="text-xl">Cloud & Deployment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.cloud.map((skill) => (
                    <Badge key={skill} variant="outline" className="px-3 py-1">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-neutral-200">
              <CardHeader>
                <CardTitle className="text-xl">Tools & Frameworks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((tool) => (
                    <Badge key={tool} variant="outline" className="px-3 py-1">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-neutral-200 mt-6">
            <CardHeader>
              <CardTitle className="text-xl">Specializations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.specializations.map((spec) => (
                  <Badge key={spec} className="px-3 py-1 bg-neutral-900 text-white">
                    {spec}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-neutral-900">About</h2>
          <p className="text-lg text-neutral-600 mb-12">
            Academic background and research interests
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Education */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-neutral-900">Education</h3>
              <div className="space-y-6">
                {education.map((edu, idx) => (
                  <Card key={idx} className="border-neutral-200">
                    <CardHeader>
                      <CardTitle className="text-lg">{edu.degree}</CardTitle>
                      <CardDescription className="text-base">
                        {edu.school}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-neutral-600 mb-2">
                        {edu.duration} | GPA: {edu.gpa}
                      </p>
                      <div className="mt-3">
                        <p className="text-sm font-semibold text-neutral-700 mb-1">Relevant Coursework:</p>
                        <p className="text-sm text-neutral-600">{edu.coursework.join(', ')}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-neutral-900">Experience</h3>
              <div className="space-y-6">
                {experience.map((exp, idx) => (
                  <Card key={idx} className="border-neutral-200">
                    <CardHeader>
                      <CardTitle className="text-lg">{exp.role}</CardTitle>
                      <CardDescription className="text-base">
                        {exp.company} | {exp.location}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-neutral-600 mb-3">{exp.duration}</p>
                      <ul className="list-disc list-inside space-y-2 text-sm text-neutral-700 mb-3">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i}>{resp}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1 mt-3">
                        {exp.tech.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Interests & Focus */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-neutral-200">
              <CardHeader>
                <CardTitle className="text-xl">Research Interests</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {interests.map((interest, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-neutral-900 mr-2">•</span>
                      <span className="text-neutral-700">{interest}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-neutral-200">
              <CardHeader>
                <CardTitle className="text-xl">Current Learning Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {currentFocus.map((focus, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-neutral-900 mr-2">•</span>
                      <span className="text-neutral-700">{focus}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-neutral-900">Certifications</h2>
          <p className="text-lg text-neutral-600 mb-12">
            Professional certifications and credentials
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, idx) => (
              <Card key={idx} className="border-neutral-200">
                <CardHeader>
                  <CardTitle className="text-lg">{cert.name}</CardTitle>
                  <CardDescription>{cert.issuer}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-600">{cert.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-neutral-900">Resume & Contact</h2>
          <p className="text-lg text-neutral-600 mb-12">
            Get in touch for opportunities or collaborations
          </p>

          {/* Resume Embed */}
          <Card className="border-neutral-200 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Resume</CardTitle>
                <Button asChild variant="outline" size="sm">
                  <a href={profileData.resumeUrl} download target="_blank" rel="noopener noreferrer">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </a>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="w-full h-[600px] border border-neutral-200 rounded">
                <iframe
                  src={profileData.resumeUrl}
                  className="w-full h-full"
                  title="Resume"
                />
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="border-neutral-200">
              <CardHeader>
                <CardTitle className="text-xl">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-neutral-600" />
                  <a href={`mailto:${profileData.email}`} className="text-neutral-700 hover:text-neutral-900">
                    {profileData.email}
                  </a>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-neutral-600" />
                  <span className="text-neutral-700">{profileData.phone}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-neutral-200">
              <CardHeader>
                <CardTitle className="text-xl">Connect Online</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5 mr-3" />
                    LinkedIn Profile
                    <ExternalLink className="h-4 w-4 ml-auto" />
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={profileData.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5 mr-3" />
                    GitHub Profile
                    <ExternalLink className="h-4 w-4 ml-auto" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Simple Contact Form */}
          <Card className="border-neutral-200">
            <CardHeader>
              <CardTitle className="text-xl">Send a Message</CardTitle>
              <CardDescription>I'll get back to you as soon as possible</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                alert('This is a mock form. In production, this would send an email or save to database.');
              }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    required
                  />
                </div>
                <Button type="submit" className="bg-neutral-900 hover:bg-neutral-800 text-white">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-neutral-400 mb-4">
            © {new Date().getFullYear()} {profileData.name}. Built with React, FastAPI, and MongoDB.
          </p>
          <div className="flex justify-center gap-6">
            <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white">
              <Github className="h-5 w-5" />
            </a>
            <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href={`mailto:${profileData.email}`} className="text-neutral-400 hover:text-white">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
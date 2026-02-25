import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ArrowRight, Code, Brain, Database } from 'lucide-react';
import { profileData } from '../mock';

const Home = () => {
  const techStack = ['Python', 'Machine Learning', 'LLMs', 'NLP', 'AWS', 'TensorFlow', 'FastAPI', 'MongoDB'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pastel-bg via-white to-pastel-secondary/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-pastel-primary/10 text-pastel-primary rounded-full text-sm font-medium mb-4">
              Available for Internships & Full-time Roles
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 text-pastel-text">
            {profileData.name}
          </h1>
          
          <p className="text-2xl sm:text-3xl text-pastel-primary mb-6 font-mono">
            {profileData.title}
          </p>
          
          <p className="text-lg text-pastel-muted max-w-2xl mx-auto mb-8 leading-relaxed">
            {profileData.summary}
          </p>
          
          {/* Tech Keywords */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {techStack.map((tech) => (
              <Badge key={tech} className="px-3 py-1 text-sm bg-pastel-accent/20 text-pastel-accent-dark border-pastel-accent/30 hover:bg-pastel-accent/30">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/projects">
              <Button className="bg-pastel-primary hover:bg-pastel-primary-dark text-white px-6 py-3 text-base">
                View Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                variant="outline"
                className="border-pastel-primary text-pastel-primary hover:bg-pastel-primary/10 px-6 py-3 text-base"
              >
                Get Resume
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-pastel-text">What I Do</h2>
          <p className="text-center text-pastel-muted mb-12 max-w-2xl mx-auto">
            Focused on building production-ready AI/ML systems and solving real-world problems
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-pastel-bg border border-pastel-border hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pastel-primary/10 mb-4">
                <Brain className="h-8 w-8 text-pastel-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-pastel-text">Machine Learning</h3>
              <p className="text-pastel-muted">
                Building ML models for NLP, sentiment analysis, and anomaly detection with focus on accuracy and deployment
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-pastel-bg border border-pastel-border hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pastel-secondary/20 mb-4">
                <Code className="h-8 w-8 text-pastel-secondary-dark" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-pastel-text">LLM Applications</h3>
              <p className="text-pastel-muted">
                Developing LLM-powered applications using OpenAI APIs, fine-tuning, and prompt engineering for real use cases
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-pastel-bg border border-pastel-border hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pastel-accent/20 mb-4">
                <Database className="h-8 w-8 text-pastel-accent-dark" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-pastel-text">Full-Stack Development</h3>
              <p className="text-pastel-muted">
                Creating end-to-end ML systems with FastAPI backends, React frontends, and cloud deployment on AWS
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-pastel-primary/10 via-pastel-secondary/10 to-pastel-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-pastel-text">Let's Work Together</h2>
          <p className="text-lg text-pastel-muted mb-8">
            I'm actively seeking internship and full-time opportunities in AI/ML engineering
          </p>
          <Link to="/contact">
            <Button className="bg-pastel-primary hover:bg-pastel-primary-dark text-white px-8 py-3 text-base">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
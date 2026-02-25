import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../mock';

const Projects = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-bg via-white to-pastel-primary/5 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-pastel-text">Technical Projects</h1>
          <p className="text-lg text-pastel-muted max-w-2xl mx-auto">
            Hands-on implementations focusing on ML systems, NLP, and production deployment
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project) => (
            <Card key={project.id} className="border-pastel-border shadow-md hover:shadow-xl transition-shadow bg-white">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2 text-pastel-text">{project.name}</CardTitle>
                    <CardDescription className="text-base text-pastel-muted">
                      {project.type} | {project.duration} | 
                      <span className={`ml-2 font-medium ${
                        project.status === 'Completed' ? 'text-pastel-secondary-dark' : 'text-pastel-accent-dark'
                      }`}>
                        {project.status}
                      </span>
                    </CardDescription>
                  </div>
                  {project.github && (
                    <Button variant="outline" size="sm" className="border-pastel-primary text-pastel-primary hover:bg-pastel-primary/10" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 rounded-lg bg-pastel-bg border border-pastel-border">
                  <h4 className="font-semibold mb-2 text-sm uppercase text-pastel-primary">Problem Definition</h4>
                  <p className="text-pastel-text">{project.problem}</p>
                </div>

                <div className="p-4 rounded-lg bg-pastel-secondary/10 border border-pastel-secondary/30">
                  <h4 className="font-semibold mb-2 text-sm uppercase text-pastel-secondary-dark">Approach</h4>
                  <p className="text-pastel-text">{project.approach}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-sm uppercase text-pastel-text">Implementation Details</h4>
                  <ul className="list-disc list-inside space-y-2 text-pastel-muted">
                    {project.implementation.map((item, idx) => (
                      <li key={idx} className="text-sm leading-relaxed">{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-sm uppercase text-pastel-text">Technology Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} className="bg-pastel-primary/10 text-pastel-primary border-pastel-primary/30">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-pastel-accent/10 border border-pastel-accent/30">
                  <h4 className="font-semibold mb-2 text-sm uppercase text-pastel-accent-dark">Results & Evaluation</h4>
                  <p className="text-pastel-text">{project.results}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-sm uppercase text-pastel-text">Key Learnings</h4>
                  <p className="text-pastel-muted italic">{project.learnings}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
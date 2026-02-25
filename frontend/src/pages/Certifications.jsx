import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Award, CheckCircle } from 'lucide-react';
import { certifications } from '../mock';

const Certifications = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-pastel-accent/5 to-pastel-secondary/10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-pastel-primary/10 mb-6">
            <Award className="h-10 w-10 text-pastel-primary" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-pastel-text">Certifications</h1>
          <p className="text-lg text-pastel-muted max-w-2xl mx-auto">
            Professional certifications and credentials demonstrating technical expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <Card key={idx} className="border-pastel-border shadow-md hover:shadow-xl transition-all hover:scale-105 bg-white">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2 text-pastel-text">{cert.name}</CardTitle>
                    <CardDescription className="text-base text-pastel-muted">{cert.issuer}</CardDescription>
                  </div>
                  <CheckCircle className="h-6 w-6 text-pastel-secondary-dark" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-pastel-primary/10 text-pastel-primary text-sm font-medium">
                    {cert.date}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 p-6 rounded-lg bg-gradient-to-r from-pastel-primary/10 to-pastel-secondary/10 border border-pastel-border">
          <h3 className="text-lg font-semibold text-pastel-text mb-2">Continuous Learning</h3>
          <p className="text-pastel-muted">
            I'm committed to staying current with the latest developments in AI/ML through online courses, 
            research papers, and hands-on projects. Currently exploring advanced LLM techniques and cloud-native architectures.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Certifications;
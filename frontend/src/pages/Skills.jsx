import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Code, Brain, Cloud, Wrench, Sparkles } from 'lucide-react';
import { skills } from '../mock';

const Skills = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-pastel-secondary/5 to-pastel-accent/5 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-pastel-text">Technical Skills</h1>
          <p className="text-lg text-pastel-muted max-w-2xl mx-auto">
            Core competencies in AI/ML engineering and systems development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card className="border-pastel-border shadow-md hover:shadow-lg transition-shadow bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pastel-primary/10">
                  <Code className="h-5 w-5 text-pastel-primary" />
                </div>
                <CardTitle className="text-xl text-pastel-text">Programming Languages</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((lang) => (
                  <Badge key={lang} variant="outline" className="px-3 py-1 border-pastel-primary/30 text-pastel-text hover:bg-pastel-primary/5">
                    {lang}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-pastel-border shadow-md hover:shadow-lg transition-shadow bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pastel-secondary/20">
                  <Brain className="h-5 w-5 text-pastel-secondary-dark" />
                </div>
                <CardTitle className="text-xl text-pastel-text">Machine Learning & AI</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.aiml.map((skill) => (
                  <Badge key={skill} variant="outline" className="px-3 py-1 border-pastel-secondary/30 text-pastel-text hover:bg-pastel-secondary/10">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-pastel-border shadow-md hover:shadow-lg transition-shadow bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pastel-accent/20">
                  <Cloud className="h-5 w-5 text-pastel-accent-dark" />
                </div>
                <CardTitle className="text-xl text-pastel-text">Cloud & Deployment</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.cloud.map((skill) => (
                  <Badge key={skill} variant="outline" className="px-3 py-1 border-pastel-accent/30 text-pastel-text hover:bg-pastel-accent/10">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-pastel-border shadow-md hover:shadow-lg transition-shadow bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pastel-primary/10">
                  <Wrench className="h-5 w-5 text-pastel-primary" />
                </div>
                <CardTitle className="text-xl text-pastel-text">Tools & Frameworks</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((tool) => (
                  <Badge key={tool} variant="outline" className="px-3 py-1 border-pastel-primary/30 text-pastel-text hover:bg-pastel-primary/5">
                    {tool}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-pastel-border shadow-md bg-gradient-to-br from-pastel-primary/5 to-pastel-secondary/5">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-pastel-primary/20">
                <Sparkles className="h-5 w-5 text-pastel-primary" />
              </div>
              <CardTitle className="text-xl text-pastel-text">Specializations</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {skills.specializations.map((spec) => (
                <Badge key={spec} className="px-4 py-2 bg-pastel-primary text-white hover:bg-pastel-primary-dark">
                  {spec}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Skills;
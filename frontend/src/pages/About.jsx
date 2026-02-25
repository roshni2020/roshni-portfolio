import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { GraduationCap, Briefcase, Heart, Target } from 'lucide-react';
import { education, experience, interests, currentFocus } from '../mock';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-bg via-white to-pastel-secondary/10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-pastel-text">About Me</h1>
          <p className="text-lg text-pastel-muted max-w-2xl mx-auto">
            Academic background, professional experience, and research interests
          </p>
        </div>

        {/* Education & Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-pastel-primary/10">
                <GraduationCap className="h-6 w-6 text-pastel-primary" />
              </div>
              <h2 className="text-3xl font-semibold text-pastel-text">Education</h2>
            </div>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <Card key={idx} className="border-pastel-border shadow-md hover:shadow-lg transition-shadow bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg text-pastel-text">{edu.degree}</CardTitle>
                    <CardDescription className="text-base text-pastel-muted">
                      {edu.school}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-3">
                      <span className="text-sm text-pastel-primary font-medium">{edu.duration}</span>
                      <span className="text-sm text-pastel-muted ml-3">GPA: {edu.gpa}</span>
                    </div>
                    <div className="mt-4 p-3 rounded-lg bg-pastel-bg">
                      <p className="text-sm font-semibold text-pastel-text mb-2">Relevant Coursework:</p>
                      <div className="flex flex-wrap gap-1">
                        {edu.coursework.map((course, i) => (
                          <Badge key={i} variant="secondary" className="text-xs bg-pastel-secondary/20 text-pastel-secondary-dark border-0">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-pastel-accent/20">
                <Briefcase className="h-6 w-6 text-pastel-accent-dark" />
              </div>
              <h2 className="text-3xl font-semibold text-pastel-text">Experience</h2>
            </div>
            <div className="space-y-6">
              {experience.map((exp, idx) => (
                <Card key={idx} className="border-pastel-border shadow-md hover:shadow-lg transition-shadow bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg text-pastel-text">{exp.role}</CardTitle>
                    <CardDescription className="text-base text-pastel-muted">
                      {exp.company} | {exp.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-pastel-primary font-medium mb-3">{exp.duration}</p>
                    <ul className="list-disc list-inside space-y-2 text-sm text-pastel-muted mb-4">
                      {exp.responsibilities.map((resp, i) => (
                        <li key={i} className="leading-relaxed">{resp}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1">
                      {exp.tech.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs bg-pastel-accent/20 text-pastel-accent-dark border-0">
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
          <Card className="border-pastel-border shadow-md bg-gradient-to-br from-pastel-secondary/10 to-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pastel-secondary/30">
                  <Heart className="h-5 w-5 text-pastel-secondary-dark" />
                </div>
                <CardTitle className="text-xl text-pastel-text">Research Interests</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {interests.map((interest, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-pastel-secondary-dark mr-2 mt-1">•</span>
                    <span className="text-pastel-text">{interest}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-pastel-border shadow-md bg-gradient-to-br from-pastel-primary/10 to-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pastel-primary/20">
                  <Target className="h-5 w-5 text-pastel-primary" />
                </div>
                <CardTitle className="text-xl text-pastel-text">Current Learning Focus</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {currentFocus.map((focus, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-pastel-primary mr-2 mt-1">•</span>
                    <span className="text-pastel-text">{focus}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
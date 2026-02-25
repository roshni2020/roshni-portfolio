import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Mail, Phone, Linkedin, Github, Download, Send, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { profileData } from '../mock';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await axios.post(`${API}/contact`, formData);
      
      if (response.data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        // Clear success message after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      
      // Clear error message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-bg via-white to-pastel-primary/10 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-pastel-text">Get in Touch</h1>
          <p className="text-lg text-pastel-muted max-w-2xl mx-auto">
            I'm actively seeking internship and full-time opportunities. Let's connect!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          <Card className="border-pastel-border shadow-md hover:shadow-lg transition-shadow bg-white">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="p-3 rounded-full bg-pastel-primary/10 mb-4">
                  <Mail className="h-6 w-6 text-pastel-primary" />
                </div>
                <h3 className="font-semibold text-pastel-text mb-2">Email</h3>
                <a href={`mailto:${profileData.email}`} className="text-sm text-pastel-muted hover:text-pastel-primary transition-colors">
                  {profileData.email}
                </a>
              </div>
            </CardContent>
          </Card>

          <Card className="border-pastel-border shadow-md hover:shadow-lg transition-shadow bg-white">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="p-3 rounded-full bg-pastel-secondary/20 mb-4">
                  <Phone className="h-6 w-6 text-pastel-secondary-dark" />
                </div>
                <h3 className="font-semibold text-pastel-text mb-2">Phone</h3>
                <span className="text-sm text-pastel-muted">{profileData.phone}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-pastel-border shadow-md hover:shadow-lg transition-shadow bg-white">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="p-3 rounded-full bg-pastel-accent/20 mb-4">
                  <MapPin className="h-6 w-6 text-pastel-accent-dark" />
                </div>
                <h3 className="font-semibold text-pastel-text mb-2">Location</h3>
                <span className="text-sm text-pastel-muted">{profileData.location}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Resume Section */}
        <Card className="border-pastel-border shadow-md mb-8 bg-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl text-pastel-text">Resume</CardTitle>
                <CardDescription className="text-pastel-muted">View or download my complete resume</CardDescription>
              </div>
              <Button asChild className="bg-pastel-primary hover:bg-pastel-primary-dark text-white">
                <a href={profileData.resumeUrl} download target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </a>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="w-full h-[600px] border border-pastel-border rounded-lg overflow-hidden">
              <iframe
                src={profileData.resumeUrl}
                className="w-full h-full"
                title="Resume"
              />
            </div>
          </CardContent>
        </Card>

        {/* Contact Form & Social Links */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <Card className="lg:col-span-2 border-pastel-border shadow-md bg-white">
            <CardHeader>
              <CardTitle className="text-2xl text-pastel-text">Send a Message</CardTitle>
              <CardDescription className="text-pastel-muted">I'll get back to you as soon as possible</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Success Message */}
                {submitStatus === 'success' && (
                  <div className="p-4 rounded-lg bg-pastel-secondary/20 border border-pastel-secondary/40 flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-pastel-secondary-dark mt-0.5" />
                    <div>
                      <p className="font-medium text-pastel-secondary-dark">Message sent successfully!</p>
                      <p className="text-sm text-pastel-muted">I'll get back to you soon.</p>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {submitStatus === 'error' && (
                  <div className="p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-red-800">Failed to send message</p>
                      <p className="text-sm text-red-600">Please try again or email me directly.</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-pastel-text mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-pastel-border rounded-md focus:outline-none focus:ring-2 focus:ring-pastel-primary bg-white text-pastel-text"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-pastel-text mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-pastel-border rounded-md focus:outline-none focus:ring-2 focus:ring-pastel-primary bg-white text-pastel-text"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-pastel-text mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-pastel-border rounded-md focus:outline-none focus:ring-2 focus:ring-pastel-primary bg-white text-pastel-text"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-pastel-text mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-3 py-2 border border-pastel-border rounded-md focus:outline-none focus:ring-2 focus:ring-pastel-primary bg-white text-pastel-text resize-none"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-pastel-primary hover:bg-pastel-primary-dark text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card className="border-pastel-border shadow-md bg-gradient-to-br from-pastel-secondary/10 to-white">
            <CardHeader>
              <CardTitle className="text-xl text-pastel-text">Connect Online</CardTitle>
              <CardDescription className="text-pastel-muted">Find me on these platforms</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start border-pastel-border hover:bg-pastel-primary/5 hover:border-pastel-primary"
                asChild
              >
                <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5 mr-3 text-pastel-primary" />
                  <span className="text-pastel-text">LinkedIn</span>
                </a>
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start border-pastel-border hover:bg-pastel-primary/5 hover:border-pastel-primary"
                asChild
              >
                <a href={profileData.github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5 mr-3 text-pastel-text" />
                  <span className="text-pastel-text">GitHub</span>
                </a>
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start border-pastel-border hover:bg-pastel-primary/5 hover:border-pastel-primary"
                asChild
              >
                <a href={`mailto:${profileData.email}`}>
                  <Mail className="h-5 w-5 mr-3 text-pastel-accent-dark" />
                  <span className="text-pastel-text">Email</span>
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
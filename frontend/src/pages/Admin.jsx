import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { BarChart3, Eye, Mail, TrendingUp, Users, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/button';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Admin = () => {
  const [analytics, setAnalytics] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [analyticsRes, messagesRes] = await Promise.all([
        axios.get(`${API}/analytics/summary`),
        axios.get(`${API}/contact/messages`)
      ]);
      
      setAnalytics(analyticsRes.data);
      setMessages(messagesRes.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pastel-bg via-white to-pastel-primary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pastel-primary mx-auto mb-4"></div>
          <p className="text-pastel-muted">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-bg via-white to-pastel-primary/5 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-pastel-text mb-2">Admin Dashboard</h1>
            <p className="text-pastel-muted">Portfolio analytics and contact messages</p>
          </div>
          <Button 
            onClick={fetchData}
            className="bg-pastel-primary hover:bg-pastel-primary-dark text-white"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-pastel-border shadow-md bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-pastel-muted mb-1">Total Views</p>
                  <p className="text-3xl font-bold text-pastel-text">{analytics?.total_views || 0}</p>
                </div>
                <div className="p-3 rounded-full bg-pastel-primary/10">
                  <Eye className="h-6 w-6 text-pastel-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-pastel-border shadow-md bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-pastel-muted mb-1">Messages</p>
                  <p className="text-3xl font-bold text-pastel-text">{messages?.length || 0}</p>
                </div>
                <div className="p-3 rounded-full bg-pastel-secondary/20">
                  <Mail className="h-6 w-6 text-pastel-secondary-dark" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-pastel-border shadow-md bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-pastel-muted mb-1">Most Viewed</p>
                  <p className="text-xl font-bold text-pastel-text">
                    {analytics?.page_views ? 
                      Object.entries(analytics.page_views)
                        .sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'
                      : 'N/A'
                    }
                  </p>
                </div>
                <div className="p-3 rounded-full bg-pastel-accent/20">
                  <TrendingUp className="h-6 w-6 text-pastel-accent-dark" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-pastel-border shadow-md bg-white">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-pastel-muted mb-1">Unread Messages</p>
                  <p className="text-3xl font-bold text-pastel-text">
                    {messages?.filter(m => !m.read).length || 0}
                  </p>
                </div>
                <div className="p-3 rounded-full bg-pastel-primary/10">
                  <Users className="h-6 w-6 text-pastel-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Page Views Breakdown */}
          <Card className="border-pastel-border shadow-md bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pastel-primary/10">
                  <BarChart3 className="h-5 w-5 text-pastel-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl text-pastel-text">Page Views</CardTitle>
                  <CardDescription>Views breakdown by page</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analytics?.page_views && Object.entries(analytics.page_views)
                  .sort((a, b) => b[1] - a[1])
                  .map(([page, views]) => (
                    <div key={page} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-pastel-primary"></div>
                        <span className="text-pastel-text capitalize font-medium">{page}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-32 bg-pastel-bg rounded-full h-2">
                          <div 
                            className="bg-pastel-primary h-2 rounded-full" 
                            style={{ 
                              width: `${analytics.total_views > 0 ? (views / analytics.total_views) * 100 : 0}%` 
                            }}
                          ></div>
                        </div>
                        <Badge variant="secondary" className="bg-pastel-primary/10 text-pastel-primary">
                          {views}
                        </Badge>
                      </div>
                    </div>
                  ))
                }
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="border-pastel-border shadow-md bg-white">
            <CardHeader>
              <CardTitle className="text-xl text-pastel-text">Recent Activity</CardTitle>
              <CardDescription>Latest page visits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {analytics?.recent_visits && analytics.recent_visits.length > 0 ? (
                  analytics.recent_visits.map((visit, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-pastel-bg">
                      <div>
                        <p className="text-sm font-medium text-pastel-text capitalize">{visit.page}</p>
                        <p className="text-xs text-pastel-muted">
                          {new Date(visit.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {visit.action}
                      </Badge>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-pastel-muted text-center py-8">No recent activity</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Messages */}
        <Card className="border-pastel-border shadow-md bg-white mt-8">
          <CardHeader>
            <CardTitle className="text-xl text-pastel-text">Contact Messages</CardTitle>
            <CardDescription>Messages received from portfolio visitors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {messages && messages.length > 0 ? (
                messages.map((message) => (
                  <div 
                    key={message.id} 
                    className="p-4 rounded-lg border border-pastel-border hover:shadow-md transition-shadow bg-white"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-pastel-text">{message.name}</h3>
                        <p className="text-sm text-pastel-muted">{message.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-pastel-muted">
                          {new Date(message.timestamp).toLocaleDateString()}
                        </p>
                        {!message.read && (
                          <Badge className="mt-1 bg-pastel-accent text-white text-xs">
                            New
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="font-medium text-pastel-text mb-2">{message.subject}</p>
                    <p className="text-sm text-pastel-muted">{message.message}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <Mail className="h-12 w-12 text-pastel-muted mx-auto mb-4" />
                  <p className="text-pastel-muted">No messages yet</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;

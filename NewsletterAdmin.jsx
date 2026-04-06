import React, { useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { useTheme } from '@/components/ui/ThemeProvider';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, Mail, Users, BarChart3, Send } from 'lucide-react';
import { useCampaigns, useSubscribers, useCreateCampaign, useSendNewsletter } from '@/components/hooks/useNewsletterData';

export default function NewsletterAdmin() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('campaigns');
  const [showEditor, setShowEditor] = useState(false);

  const { data: campaigns = [], isLoading: campLoading } = useCampaigns();
  const { data: subscribers = [], isLoading: subLoading } = useSubscribers();
  const createMut = useCreateCampaign();
  const sendMut = useSendNewsletter();

  // ✅ FIXED: use _app_role instead of role (which doesn't exist)
  const isAuth =
    user?.is_newsletter_admin ||
    user?._app_role === 'hiimneo' ||
    user?._app_role === 'admin';

  if (!isAuth) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="text-center">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />
          <h1 className="text-2xl font-semibold mb-2">Access Denied</h1>
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
            Only newsletter admins can access this area.
          </p>
          <Button onClick={() => window.history.back()} variant="outline" className="mt-6">
            ← Go Back
          </Button>
        </div>
      </div>
    );
  }

  const activeCount = subscribers.filter(s => s.status === 'active').length;
  const byLang = subscribers.reduce((acc, s) => {
    acc[s.language_preference || 'en'] = (acc[s.language_preference || 'en'] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-950' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`border-b ${theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-light mb-2">Newsletter Admin</h1>
              <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                Manage campaigns and subscribers
              </p>
            </div>
            <Button
              onClick={() => setShowEditor(true)}
              className="bg-[#D4AF37] text-black hover:bg-[#B8960F]"
            >
              <Send className="w-4 h-4 mr-2" />
              New Campaign
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className={`grid w-full grid-cols-3 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <TabsTrigger value="campaigns">
              <Mail className="w-4 h-4 mr-2" />
              Campaigns ({campaigns.length})
            </TabsTrigger>
            <TabsTrigger value="subscribers">
              <Users className="w-4 h-4 mr-2" />
              Subscribers ({activeCount})
            </TabsTrigger>
            <TabsTrigger value="stats">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Campaigns Tab */}
          <TabsContent value="campaigns">
            <div className="space-y-4">
              {campLoading ? (
                <p>Loading...</p>
              ) : campaigns.length === 0 ? (
                <div className={`text-center py-12 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
                  <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                    No campaigns yet. Create your first newsletter!
                  </p>
                </div>
              ) : (
                campaigns.map(c => (
                  <div key={c.id} className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{c.title}</h3>
                        <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          Status: {c.status} • Sent: {c.sent_count || 0} • Failed: {c.failed_count || 0}
                        </p>
                      </div>
                      {c.status === 'draft' && (
                        <Button
                          onClick={() => sendMut.mutate({ campaign_id: c.id })}
                          disabled={sendMut.isPending}
                          size="sm"
                          className="bg-[#D4AF37] text-black hover:bg-[#B8960F]"
                        >
                          Send Now
                        </Button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          {/* Subscribers Tab */}
          <TabsContent value="subscribers">
            <div className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                <div className={`p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
                  <p className="text-2xl font-bold text-green-500">{activeCount}</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Active</p>
                </div>
                <div className={`p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
                  <p className="text-2xl font-bold text-blue-500">{byLang.en || 0}</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>English</p>
                </div>
                <div className={`p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
                  <p className="text-2xl font-bold text-blue-500">{byLang.de || 0}</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>German</p>
                </div>
                <div className={`p-4 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
                  <p className="text-2xl font-bold text-blue-500">{byLang.da || 0}</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Danish</p>
                </div>
              </div>

              {subLoading ? (
                <p>Loading...</p>
              ) : (
                <div className={`rounded-xl overflow-hidden ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
                  <table className="w-full">
                    <thead className={theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'}>
                      <tr>
                        <th className="text-left p-4">Email</th>
                        <th className="text-left p-4">Language</th>
                        <th className="text-left p-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers.map(s => (
                        <tr key={s.id} className={`border-t ${theme === 'dark' ? 'border-gray-800' : 'border-gray-100'}`}>
                          <td className="p-4">{s.user_email}</td>
                          <td className="p-4">{s.language_preference?.toUpperCase() || 'EN'}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded text-xs ${
                              s.status === 'active'  ? 'bg-green-500/10 text-green-500' :
                              s.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                              'bg-gray-500/10 text-gray-500'
                            }`}>
                              {s.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Stats Tab */}
          <TabsContent value="stats">
            <div className={`p-6 rounded-xl ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
              <h3 className="text-lg font-semibold mb-4">Campaign Performance</h3>
              <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                Total campaigns: {campaigns.length}<br />
                Total sent: {campaigns.reduce((sum, c) => sum + (c.sent_count || 0), 0)}<br />
                Active subscribers: {activeCount}
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Simple Campaign Editor Modal */}
      {showEditor && (
        <SimpleCampaignEditor
          onClose={() => setShowEditor(false)}
          onCreate={(data) => {
            createMut.mutate(data);
            setShowEditor(false);
          }}
          theme={theme}
          user={user}
        />
      )}
    </div>
  );
}

function SimpleCampaignEditor({ onClose, onCreate, theme, user }) {
  const [form, setForm] = useState({
    title: '',
    subject_en: '', subject_de: '', subject_da: '',
    content_html_en: '', content_html_de: '', content_html_da: '',
  });

  const handleSave = () => {
    onCreate({
      ...form,
      created_by: user.email,
      status: 'draft',
      target_languages: ['en', 'de', 'da'],
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className={`max-w-3xl w-full my-8 rounded-xl p-6 ${
        theme === 'dark' ? 'bg-gray-900' : 'bg-white'
      }`}>
        <h2 className="text-2xl font-semibold mb-4">Create Campaign</h2>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm({...form, title: e.target.value})}
              className={`w-full px-4 py-2 rounded-lg border ${
                theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}
              placeholder="February Newsletter"
            />
          </div>

          {[
            { lang: 'en', label: 'English',  subPlaceholder: 'Subject line...',  bodyPlaceholder: 'HTML content...' },
            { lang: 'de', label: 'German',   subPlaceholder: 'Betreff...',       bodyPlaceholder: 'HTML-Inhalt...' },
            { lang: 'da', label: 'Danish',   subPlaceholder: 'Emne...',          bodyPlaceholder: 'HTML-indhold...' },
          ].map(({ lang, label, subPlaceholder, bodyPlaceholder }) => (
            <div key={lang} className="border-t pt-4">
              <h3 className="font-medium mb-3">{label} Version</h3>
              <div className="space-y-3">
                <input
                  value={form[`subject_${lang}`]}
                  onChange={(e) => setForm({...form, [`subject_${lang}`]: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                  }`}
                  placeholder={subPlaceholder}
                />
                <textarea
                  value={form[`content_html_${lang}`]}
                  onChange={(e) => setForm({...form, [`content_html_${lang}`]: e.target.value})}
                  rows={4}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                  }`}
                  placeholder={bodyPlaceholder}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Button onClick={handleSave} className="bg-[#D4AF37] text-black hover:bg-[#B8960F]">
            Create Campaign
          </Button>
          <Button onClick={onClose} variant="outline">Cancel</Button>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { 
  Settings as SettingsIcon, 
  Globe, 
  DollarSign, 
  Calendar, 
  Clock, 
  User, 
  Bell, 
  Shield, 
  Palette,
  Save,
  Check
} from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useApp } from '../contexts/AppContext';

interface UserSettings {
  country: string;
  currency: string;
  dateFormat: string;
  timeFormat: string;
  timezone: string;
  language: string;
  theme: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    reminders: boolean;
    payments: boolean;
    maintenance: boolean;
  };
  privacy: {
    profileVisibility: string;
    dataSharing: boolean;
    analytics: boolean;
  };
}

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'notifications' | 'privacy' | 'appearance'>('general');
  const [showSaveToast, setShowSaveToast] = useState(false);
  const { refreshSettings, theme, setTheme } = useApp();
  const [settings, setSettings] = useState<UserSettings>({
    country: 'US',
    currency: 'USD',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12',
    timezone: 'America/New_York',
    language: 'en',
    theme: 'light',
    notifications: {
      email: true,
      push: true,
      sms: false,
      reminders: true,
      payments: true,
      maintenance: true
    },
    privacy: {
      profileVisibility: 'private',
      dataSharing: false,
      analytics: true
    }
  });
 const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
  });
  const countries = [
    { code: 'US', name: 'United States', currency: 'USD' },
    { code: 'CA', name: 'Canada', currency: 'CAD' },
    { code: 'GB', name: 'United Kingdom', currency: 'GBP' },
    { code: 'AU', name: 'Australia', currency: 'AUD' },
    { code: 'DE', name: 'Germany', currency: 'EUR' },
    { code: 'FR', name: 'France', currency: 'EUR' },
    { code: 'JP', name: 'Japan', currency: 'JPY' },
    { code: 'IN', name: 'India', currency: 'INR' },
    { code: 'BR', name: 'Brazil', currency: 'BRL' },
    { code: 'MX', name: 'Mexico', currency: 'MXN' }
  ];

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' },
    { code: 'MXN', name: 'Mexican Peso', symbol: '$' }
  ];

  const timezones = [
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'America/Toronto',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Kolkata',
    'Australia/Sydney'
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'zh', name: 'Chinese' },
    { code: 'hi', name: 'Hindi' }
  ];

  const handleCountryChange = (countryCode: string) => {
    const country = countries.find(c => c.code === countryCode);
    if (country) {
      setSettings(prev => ({
        ...prev,
        country: countryCode,
        currency: country.currency
      }));
    }
  };

  // const handleSave = () => {
  //   // In a real app, this would save to the backend
  //   localStorage.setItem('userSettings', JSON.stringify(settings));
  //   setShowSaveToast(true);
  //   setTimeout(() => setShowSaveToast(false), 3000);
  // };
 

// Inside the Settings component
// const handleSave = async () => {
//   try {
//     await api.post('/settings', settings, {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem('token')}`, // Adjust based on your auth setup
//       },
//     });
//     setShowSaveToast(true);
//     await refreshSettings();
//     setTimeout(() => setShowSaveToast(false), 3000);
//   } catch (error) {
//     console.error('Error saving settings:', error);
//     // Handle error (e.g., show error toast)
//   }
// };

// // Fetch settings when component mounts
// useEffect(() => {
//   const fetchSettings = async () => {
//     try {
//       const response = await api.get('/settings', {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       });
//       setSettings(response.data);
//     } catch (error) {
//       console.error('Error fetching settings:', error);
//     }
//   };
//   fetchSettings();
// }, []);
const handleSave = async () => {
    try {
      await api.post('/settings', settings, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setShowSaveToast(true);
      setTheme(settings.theme); // Update global theme immediately
      await refreshSettings();
      setTimeout(() => setShowSaveToast(false), 3000);
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    }
  };

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await api.get('/settings', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setSettings(response.data);
        setTheme(response.data.theme || 'light'); // Sync theme with fetched settings
      } catch (error) {
        console.error('Error fetching settings:', error);
        toast.error('Failed to fetch settings');
      }
    };
    fetchSettings();
  }, [setTheme]);

  const tabs = [
    { id: 'general', name: 'General', icon: SettingsIcon },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'privacy', name: 'Privacy', icon: Shield },
    { id: 'appearance', name: 'Appearance', icon: Palette }
  ];

  return (
    <div className="space-y-8">
      {/* Toast Notification */}
      {showSaveToast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg flex items-center animate-slide-in">
          <Check className="h-5 w-5 mr-3" />
          <span className="font-medium">Settings saved successfully!</span>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="mt-2 text-gray-600">Manage your account preferences and system settings</p>
        </div>
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <Save className="h-5 w-5 mr-2" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Globe className="h-6 w-6 mr-2" />
                    Regional Settings
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                      <select
                        value={settings.country}
                        onChange={(e) => handleCountryChange(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {countries.map(country => (
                          <option key={country.code} value={country.code}>
                            {country.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                      <select
                        value={settings.currency}
                        onChange={(e) => setSettings({...settings, currency: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {currencies.map(currency => (
                          <option key={currency.code} value={currency.code}>
                            {currency.symbol} {currency.name} ({currency.code})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                      <select
                        value={settings.language}
                        onChange={(e) => setSettings({...settings, language: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {languages.map(language => (
                          <option key={language.code} value={language.code}>
                            {language.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                      <select
                        value={settings.timezone}
                        onChange={(e) => setSettings({...settings, timezone: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {timezones.map(timezone => (
                          <option key={timezone} value={timezone}>
                            {timezone.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-8">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Calendar className="h-6 w-6 mr-2" />
                    Date & Time Format
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
                      <select
                        value={settings.dateFormat}
                        onChange={(e) => setSettings({...settings, dateFormat: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="MM/DD/YYYY">MM/DD/YYYY (12/31/2024)</option>
                        <option value="DD/MM/YYYY">DD/MM/YYYY (31/12/2024)</option>
                        <option value="YYYY-MM-DD">YYYY-MM-DD (2024-12-31)</option>
                        <option value="DD MMM YYYY">DD MMM YYYY (31 Dec 2024)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Time Format</label>
                      <select
                        value={settings.timeFormat}
                        onChange={(e) => setSettings({...settings, timeFormat: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="12">12-hour (2:30 PM)</option>
                        <option value="24">24-hour (14:30)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Bell className="h-6 w-6 mr-2" />
                    Notification Preferences
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Delivery Methods</h3>
                      <div className="space-y-4">
                        <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">Email Notifications</div>
                            <div className="text-sm text-gray-600">Receive notifications via email</div>
                          </div>
                          <input
                            type="checkbox"
                            checked={settings.notifications.email}
                            onChange={(e) => setSettings({
                              ...settings,
                              notifications: { ...settings.notifications, email: e.target.checked }
                            })}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
                          />
                        </label>
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Types</h3>
                      <div className="space-y-4">
                        <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">Payment Reminders</div>
                            <div className="text-sm text-gray-600">Get notified about upcoming and overdue payments</div>
                          </div>
                          <input
                            type="checkbox"
                            checked={settings.notifications.reminders}
                            onChange={(e) => setSettings({
                              ...settings,
                              notifications: { ...settings.notifications, reminders: e.target.checked }
                            })}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
                          />
                        </label>

                        <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">Payment Confirmations</div>
                            <div className="text-sm text-gray-600">Get notified when payments are received</div>
                          </div>
                          <input
                            type="checkbox"
                            checked={settings.notifications.payments}
                            onChange={(e) => setSettings({
                              ...settings,
                              notifications: { ...settings.notifications, payments: e.target.checked }
                            })}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
                          />
                        </label>

                        <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">Maintenance Requests</div>
                            <div className="text-sm text-gray-600">Get notified about maintenance requests and updates</div>
                          </div>
                          <input
                            type="checkbox"
                            checked={settings.notifications.maintenance}
                            onChange={(e) => setSettings({
                              ...settings,
                              notifications: { ...settings.notifications, maintenance: e.target.checked }
                            })}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Privacy Settings */}
            {activeTab === 'privacy' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Shield className="h-6 w-6 mr-2" />
                    Privacy & Security
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Profile Visibility</label>
                      <select
                        value={settings.privacy.profileVisibility}
                        onChange={(e) => setSettings({
                          ...settings,
                          privacy: { ...settings.privacy, profileVisibility: e.target.value }
                        })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="private">Private - Only visible to you</option>
                        <option value="team">Team - Visible to team members</option>
                        <option value="public">Public - Visible to everyone</option>
                      </select>
                    </div>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">Data Sharing</div>
                        <div className="text-sm text-gray-600">Allow sharing of anonymized usage data to improve the service</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={settings.privacy.dataSharing}
                        onChange={(e) => setSettings({
                          ...settings,
                          privacy: { ...settings.privacy, dataSharing: e.target.checked }
                        })}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
                      />
                    </label>

                    <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">Analytics</div>
                        <div className="text-sm text-gray-600">Allow collection of analytics data to improve user experience</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={settings.privacy.analytics}
                        onChange={(e) => setSettings({
                          ...settings,
                          privacy: { ...settings.privacy, analytics: e.target.checked }
                        })}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
                      />
                    </label>
                  </div>
                </div>

                <div className="border-t pt-8">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Data Management</h3>
                  <div className="space-y-4">
                    <button className="w-full text-left p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                      <div className="font-medium text-blue-900">Download Your Data</div>
                      <div className="text-sm text-blue-700">Export all your data in a portable format</div>
                    </button>
                    
                    <button className="w-full text-left p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
                      <div className="font-medium text-red-900">Delete Account</div>
                      <div className="text-sm text-red-700">Permanently delete your account and all associated data</div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Appearance Settings */}
            {activeTab === 'appearance' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Palette className="h-6 w-6 mr-2" />
                    Appearance & Theme
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-4">Theme</label>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <label className={`relative p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                          settings.theme === 'light' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <input
                            type="radio"
                            name="theme"
                            value="light"
                            checked={settings.theme === 'light'}
                            onChange={(e) => setSettings({...settings, theme: e.target.value})}
                            className="sr-only"
                          />
                          <div className="text-center">
                            <div className="w-full h-20 bg-white border border-gray-200 rounded-lg mb-3 flex items-center justify-center">
                              <div className="w-8 h-8 bg-gray-100 rounded"></div>
                            </div>
                            <div className="font-medium text-gray-900">Light</div>
                            <div className="text-sm text-gray-600">Clean and bright interface</div>
                          </div>
                        </label>

                        <label className={`relative p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                          settings.theme === 'dark' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <input
                            type="radio"
                            name="theme"
                            value="dark"
                            checked={settings.theme === 'dark'}
                            onChange={(e) => setSettings({...settings, theme: e.target.value})}
                            className="sr-only"
                          />
                          <div className="text-center">
                            <div className="w-full h-20 bg-gray-800 border border-gray-600 rounded-lg mb-3 flex items-center justify-center">
                              <div className="w-8 h-8 bg-gray-600 rounded"></div>
                            </div>
                            <div className="font-medium text-gray-900">Dark</div>
                            <div className="text-sm text-gray-600">Easy on the eyes</div>
                          </div>
                        </label>

                        <label className={`relative p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                          settings.theme === 'auto' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <input
                            type="radio"
                            name="theme"
                            value="auto"
                            checked={settings.theme === 'auto'}
                            onChange={(e) => setSettings({...settings, theme: e.target.value})}
                            className="sr-only"
                          />
                          <div className="text-center">
                            <div className="w-full h-20 bg-gradient-to-r from-white to-gray-800 border border-gray-200 rounded-lg mb-3 flex items-center justify-center">
                              <div className="w-8 h-8 bg-gradient-to-r from-gray-100 to-gray-600 rounded"></div>
                            </div>
                            <div className="font-medium text-gray-900">Auto</div>
                            <div className="text-sm text-gray-600">Matches system preference</div>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="border-t pt-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Display Options</h3>
                      <div className="space-y-4">
                        <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">Compact Mode</div>
                            <div className="text-sm text-gray-600">Show more content in less space</div>
                          </div>
                          <input
                            type="checkbox"
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
                          />
                        </label>

                        <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">High Contrast</div>
                            <div className="text-sm text-gray-600">Increase contrast for better visibility</div>
                          </div>
                          <input
                            type="checkbox"
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
                          />
                        </label>

                        <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">Animations</div>
                            <div className="text-sm text-gray-600">Enable smooth transitions and animations</div>
                          </div>
                          <input
                            type="checkbox"
                            defaultChecked
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Settings;
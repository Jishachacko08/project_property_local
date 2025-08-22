


// import React, { useState, useEffect } from 'react';
// import {
//   Home, Building, Users, UserPlus, DollarSign, FileText, Bell, Settings, LogOut, Menu, X, BarChart3, Key, Shield, FileCheck, Eye, EyeOff
// } from 'lucide-react';
// import { useAuth } from '../contexts/AuthContext';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { ToastContainer } from 'react-toastify';
// import { useApp } from '../contexts/AppContext';

// interface LayoutProps {
//   children: React.ReactNode;
//   currentPage: string;
//   onPageChange: (page: string) => void;
// }

// const Layout: React.FC<LayoutProps> = ({ children, currentPage, onPageChange }) => {
//   const { user, logout, isLoading } = useAuth();
//   const { theme } = useApp();
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [showPasswordModal, setShowPasswordModal] = useState(false);
//   const [passwordData, setPasswordData] = useState({
//     currentPassword: '',
//     newPassword: '',
//     confirmPassword: ''
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [currentPassword, setCurrentPassword] = useState(false);


 

//   const navigation = user?.permissions?.menu
//     ? [
//         { name: 'Dashboard', icon: Home, id: 'dashboard', permission: 'dashboard_view' },
//         { name: 'Properties', icon: Building, id: 'properties', permission: 'properties_view' },
//         { name: 'Tenants', icon: Users, id: 'tenants', permission: 'tenants_view' },
//         { name: 'Users', icon: UserPlus, id: 'users', permission: 'users_view' },
//         { name: 'Collections', icon: DollarSign, id: 'collections', permission: 'collections_view' },
//         { name: 'Taxes', icon: FileText, id: 'taxes', permission: 'taxes_view' },
//         { name: 'Agreements', icon: FileCheck, id: 'agreements', permission: 'agreements_view' },
//         { name: 'Reports', icon: BarChart3, id: 'reports', permission: 'reports_view' },
//         { name: 'Reminders', icon: Bell, id: 'reminders', permission: 'reminders_view' },
//         { name: 'Permissions', icon: Shield, id: 'permissions', permission: 'permissions_view' },
//       ].filter(item => {
//         const hasPermission = user.permissions.menu[item.permission];
//         console.log(`Checking permission for ${item.name}: ${item.permission} = ${hasPermission}`);
//         return hasPermission;
//       })
//     : [];

//   const handlePasswordChange = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (passwordData.newPassword !== passwordData.confirmPassword) {
//       toast.error('New passwords do not match');
//       return;
//     }
//     if (passwordData.newPassword.length < 6) {
//       toast.error('Password must be at least 6 characters long');
//       return;
//     }
//     try {
//       await axios.post('http://127.0.0.1:8000/api/change-password', {
//         current_password: passwordData.currentPassword,
//         new_password: passwordData.newPassword,
//         new_password_confirmation: passwordData.confirmPassword,
//       }, {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       });
//       toast.success('Password changed successfully');
//       setShowPasswordModal(false);
//       setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
//     } catch (error) {
//       toast.error('Failed to change password');
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <p className="text-gray-600 dark:text-gray-300">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!user) {
//     return null; // Redirect to login in a real app
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
//       {/* Mobile sidebar */}
//       <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
//         <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
//         <div className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 shadow-xl">
//           <div className="flex h-16 items-center justify-between px-4 border-b dark:border-gray-700">
//             <div className="flex items-center">
//               <Building className="h-8 w-8 text-blue-600 dark:text-blue-400" />
//               <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-gray-100">RentManager</span>
//             </div>
//             <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
//               <X className="h-6 w-6" />
//             </button>
//           </div>
//           <nav className="mt-8 px-4">
//             {navigation.map((item) => {
//               const Icon = item.icon;
//               return (
//                 <button
//                   key={item.id}
//                   onClick={() => {
//                     onPageChange(item.id);
//                     setSidebarOpen(false);
//                   }}
//                   className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors ${
//                     currentPage === item.id
//                       ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
//                       : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-gray-100'
//                   }`}
//                 >
//                   <Icon className="h-5 w-5 mr-3" />
//                   {item.name}
//                 </button>
//               );
//             })}
//           </nav>
//         </div>
//       </div>

//       {/* Desktop sidebar */}
//       <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
//         <div className="flex min-h-0 flex-1 flex-col bg-white dark:bg-gray-800 shadow-lg">
//           <div className="flex h-16 items-center px-4 border-b dark:border-gray-700">
//             <Building className="h-8 w-8 text-blue-600 dark:text-blue-400" />
//             <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-gray-100">RentManager</span>
//           </div>
//           <div className="flex flex-1 flex-col overflow-y-auto">
//             <nav className="flex-1 px-4 py-8">
//               {navigation.map((item) => {
//                 const Icon = item.icon;
//                 return (
//                   <button
//                     key={item.id}
//                     onClick={() => onPageChange(item.id)}
//                     className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors ${
//                       currentPage === item.id
//                         ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
//                         : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-gray-100'
//                     }`}
//                   >
//                     <Icon className="h-5 w-5 mr-3" />
//                     {item.name}
//                   </button>
//                 );
//               })}
//             </nav>
//           </div>
//         </div>
//       </div>

//       {/* Main content */}
//       <div className="lg:pl-64">
//         <div className="sticky top-0 z-10 bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
//           <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
//             <button
//               onClick={() => setSidebarOpen(true)}
//               className="lg:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
//             >
//               <Menu className="h-6 w-6" />
//             </button>
//             <div className="flex items-center space-x-4 ml-auto">
//               <div className="flex items-center space-x-3">
//                 <img
//                   className="h-8 w-8 rounded-full object-cover"
//                   src={`http://127.0.0.1:8000/storage/${user.avatar}`}
//                   alt={user?.name}
//                 />
//                 <div className="hidden sm:block">
//                   <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{user?.name}</div>
//                   <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role || 'Unknown'}</div>
//                 </div>
//               </div>
//               <button
//                 onClick={() => onPageChange('settings')}
//                 className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
//                 title="Settings"
//               >
//                 <Settings className="h-5 w-5" />
//               </button>
//               <button
//                 onClick={() => setShowPasswordModal(true)}
//                 className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
//                 title="Change Password"
//               >
//                 <Key className="h-5 w-5" />
//               </button>
//               <button
//                 onClick={logout}
//                 className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
//                 title="Logout"
//               >
//                 <LogOut className="h-5 w-5" />
//               </button>
//             </div>
//           </div>
//         </div>
//         <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900">
//           {children}
//         </main>
//       </div>

//       {/* Change Password Modal */}
//       {showPasswordModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
//             <div className="flex items-center mb-6">
//               <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3 mr-4">
//                 <Key className="h-6 w-6 text-blue-600 dark:text-blue-400" />
//               </div>
//               <div>
//                 <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Change Password</h2>
//                 <p className="text-gray-600 dark:text-gray-400">Update your account password</p>
//               </div>
//             </div>
//             <form onSubmit={handlePasswordChange} className="space-y-4">
//               <div className="relative">
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
//                 <input
//                   type={currentPassword ? 'text' : 'password'}
//                   value={passwordData.currentPassword}
//                   onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                   required
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setCurrentPassword(!currentPassword)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
//                 >
//                   {currentPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//               </div>
//               <div className="relative">
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
//                 <input
//                   type={showPassword ? 'text' : 'password'}
//                   value={passwordData.newPassword}
//                   onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                   required
//                   minLength={6}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
//                 >
//                   {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//               </div>
//               <div className="relative">
//                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
//                 <input
//                   type={showConfirmPassword ? 'text' : 'password'}
//                   value={passwordData.confirmPassword}
//                   onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
//                   required
//                   minLength={6}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
//                 >
//                   {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//               </div>
//               <div className="flex space-x-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => setShowPasswordModal(false)}
//                   className="flex-1 px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   Change Password
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//       <ToastContainer position="top-right" autoClose={3000} />
//     </div>
//   );
// };

// export default Layout;


import React, { useState, useEffect } from 'react';
import {
  Home, Building, Users, UserPlus, DollarSign, FileText, Bell, Settings, LogOut, Menu, X, BarChart3, Key, Shield, FileCheck, Eye, EyeOff
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

// Map string icon names from database to Lucide React components
const iconMap: { [key: string]: React.ComponentType<any> } = {
  Home,
  Building,
  Users,
  UserPlus,
  DollarSign,
  FileText,
  Bell,
  BarChart3,
  Shield,
  FileCheck,
};

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onPageChange }) => {
  const { user, logout, isLoading } = useAuth();
  const { theme } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState(false);
  const [navigation, setNavigation] = useState<any[]>([]);

  // Fetch menu permissions dynamically
  useEffect(() => {
    const fetchMenuPermissions = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/permissions', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        const menuPermissions = response.data.menu_permissions;

        // Map database menu items to navigation structure
        const mappedNavigation = menuPermissions
          .filter((item: any) => {
            const hasPermission =
              user?.role === 'admin' && item.admin_permission ||
              user?.role === 'user' && item.user_permission ||
              user?.role === 'manager' && item.manager_permission;
            console.log(`Checking permission for ${item.menu_name}: ${hasPermission}`);
            return hasPermission;
          })
          .map((item: any) => ({
            name: item.menu_name,
            icon: iconMap[item.icon] || FileText, // Fallback to FileText if icon not found
            id: item.menu_link || item.menu_name.toLowerCase().replace(/\s+/g, '-'), // Use menu_link or generate from menu_name
            permission: `${item.menu_name.toLowerCase().replace(/\s+/g, '_')}_view`,
          }));

        console.log('Navigation array:', JSON.stringify(mappedNavigation, null, 2));
        setNavigation(mappedNavigation);

        if (!mappedNavigation.length) {
          console.error('No menu items in navigation. Permissions:', JSON.stringify(menuPermissions, null, 2));
        }
      } catch (error) {
        console.error('Failed to fetch menu permissions:', error);
        toast.error('Failed to load menu permissions');
      }
    };

    if (user) {
      fetchMenuPermissions();
    }
  }, [user]);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }
    try {
      await axios.post(
        'http://127.0.0.1:8000/api/change-password',
        {
          current_password: passwordData.currentPassword,
          new_password: passwordData.newPassword,
          new_password_confirmation: passwordData.confirmPassword,
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );
      toast.success('Password changed successfully');
      setShowPasswordModal(false);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error('Failed to change password');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Redirect to login in a real app
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 shadow-xl">
          <div className="flex h-16 items-center justify-between px-4 border-b dark:border-gray-700">
            <div className="flex items-center">
              <Building className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-gray-100">RentManager</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="mt-8 px-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors ${
                    currentPage === item.id
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex min-h-0 flex-1 flex-col bg-white dark:bg-gray-800 shadow-lg">
          <div className="flex h-16 items-center px-4 border-b dark:border-gray-700">
            <Building className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-gray-100">RentManager</span>
          </div>
          <div className="flex flex-1 flex-col overflow-y-auto">
            <nav className="flex-1 px-4 py-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onPageChange(item.id)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors ${
                      currentPage === item.id
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        <div className="sticky top-0 z-10 bg-white dark:bg-gray-800 shadow-sm border-b dark:border-gray-700">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex items-center space-x-4 ml-auto">
              <div className="flex items-center space-x-3">
                <img
                  className="h-8 w-8 rounded-full object-cover"
                  src={`http://127.0.0.1:8000/storage/${user.avatar}`}
                  alt={user?.name}
                />
                <div className="hidden sm:block">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{user?.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role || 'Unknown'}</div>
                </div>
              </div>
              <button
                onClick={() => onPageChange('settings')}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                title="Settings"
              >
                <Settings className="h-5 w-5" />
              </button>
              <button
                onClick={() => setShowPasswordModal(true)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                title="Change Password"
              >
                <Key className="h-5 w-5" />
              </button>
              <button
                onClick={logout}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900">
          {children}
        </main>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3 mr-4">
                <Key className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Change Password</h2>
                <p className="text-gray-600 dark:text-gray-400">Update your account password</p>
              </div>
            </div>
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
                <input
                  type={currentPassword ? 'text' : 'password'}
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  required
                />
                <button
                  type="button"
                  onClick={() => setCurrentPassword(!currentPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {currentPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-600 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Change Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Layout;
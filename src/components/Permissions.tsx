// import React, { useState, useEffect } from 'react';

// import axios from 'axios';
// import {
//   Shield,
//   Users,
//   Settings,
//   Eye,
//   Plus,
//   Save,
//   CheckCircle,
//   XCircle,
// } from 'lucide-react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { useAuth } from '../contexts/AuthContext';

// interface Permission {
//   id: string;
//   name: string;
//   description?: string;
//   menu_link?: string; // New field for menu link
//   icon?: string; // New field for icon
//   admin_permission: boolean;
//   user_permission: boolean;
//   manager_permission: boolean;
//   category: 'menu' | 'action';
// }

// interface RolePermission {
//   roleId: string;
//   roleName: string;
// }

// const Permissions: React.FC = () => {
//   const [selectedRole, setSelectedRole] = useState<string>('admin');
//   const [showAddPermissionModal, setShowAddPermissionModal] = useState(false);
//   const [showSaveToast, setShowSaveToast] = useState(false);

//   const { refreshUser } = useAuth();
//   const [isSaving, setIsSaving] = useState(false);
//   const [newPermission, setNewPermission] = useState({
//     name: '',
//     category: 'menu' as 'menu' | 'action',
//     admin_permission: false,
//     user_permission: false,
//     manager_permission: false,
//   });
//   const [permissions, setPermissions] = useState<Permission[]>([]);

//   const rolePermissions: RolePermission[] = [
//     { roleId: 'admin', roleName: 'Administrator' },
//     { roleId: 'manager', roleName: 'Property Manager' },
//     { roleId: 'user', roleName: 'Regular User' },
//   ];

//   useEffect(() => {
//     const fetchPermissions = async () => {
//       try {
//         const response = await axios.get('http://127.0.0.1:8000/api/permissions', {
//           headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//         });

//         const menuPerms = response.data.menu_permissions.map((p: any) => ({
//           id: `menu-${p.id}`,
//           name: p.menu_name,
//           description: p.description,
//           admin_permission: p.admin_permission,
//           user_permission: p.user_permission,
//           manager_permission: p.manager_permission,
//           category: 'menu',
//         }));

//         const actionPerms = response.data.action_permissions.map((p: any) => ({
//           id: `action-${p.id}`,
//           name: p.action_name,
//           description: p.description,
//           admin_permission: p.admin_permission,
//           user_permission: p.user_permission,
//           manager_permission: p.manager_permission,
//           category: 'action',
//         }));

//         setPermissions([...menuPerms, ...actionPerms]);
//       } catch (error) {
//         console.error('Failed to fetch permissions', error);
//       }
//     };

//     fetchPermissions();
//   }, []);

//   const handlePermissionToggle = (permissionId: string, role: string) => {
//     setPermissions((prev) =>
//       prev.map((perm) =>
//         perm.id === permissionId
//           ? {
//             ...perm,
//             [`${role}_permission`]: !perm[`${role}_permission` as keyof Permission],
//           }
//           : perm
//       )
//     );
//   };

//   // const handleSavePermissions = async () => {
//   //   console.log('handleSavePermissions called');
//   //   if (isSaving) return;
//   //   setIsSaving(true);

//   //   try {
//   //     const menuPerms = permissions
//   //       .filter((p) => p.category === 'menu')
//   //       .map((p) => ({
//   //         id: p.id.replace('menu-', ''),
//   //         admin_permission: p.admin_permission,
//   //         user_permission: p.user_permission,
//   //         manager_permission: p.manager_permission,
//   //       }));

//   //     const actionPerms = permissions
//   //       .filter((p) => p.category === 'action')
//   //       .map((p) => ({
//   //         id: p.id.replace('action-', ''),
//   //         admin_permission: p.admin_permission,
//   //         user_permission: p.user_permission,
//   //         manager_permission: p.manager_permission,
//   //       }));

//   //     await axios.post(
//   //       'http://127.0.0.1:8000/api/permissions/menu',
//   //       { permissions: menuPerms },
//   //       {
//   //         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//   //       }
//   //     );

//   //     await axios.post(
//   //       'http://127.0.0.1:8000/api/permissions/action',
//   //       { permissions: actionPerms },
//   //       {
//   //         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//   //       }
//   //     );

//   //     toast.success('Permissions saved successfully!', { toastId: 'save-permissions' });
//   //     await refreshUser();
//   //   } catch (error) {
//   //     toast.error('Failed to save permissions');
//   //   }
//   //   finally {
//   //     setIsSaving(false);
//   //   }
//   // };

//   // const handleAddPermission = async (e: React.FormEvent) => {
//   //   e.preventDefault();
//   //   try {
//   //     const endpoint =
//   //       newPermission.category === 'menu'
//   //         ? '/permissions/menu/add'
//   //         : '/permissions/action/add';

//   //     const data = {
//   //       [newPermission.category === 'menu'
//   //         ? 'menu_name'
//   //         : 'action_name']: newPermission.name,
//   //       admin_permission: newPermission.admin_permission,
//   //       user_permission: newPermission.user_permission,
//   //       manager_permission: newPermission.manager_permission,
//   //     };

//   //     const response = await axios.post(
//   //       `http://127.0.0.1:8000/api${endpoint}`,
//   //       data,
//   //       {
//   //         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//   //       }
//   //     );

//   //     setPermissions([
//   //       ...permissions,
//   //       {
//   //         id: `${newPermission.category}-${response.data.permission.id}`,
//   //         name: newPermission.name,
//   //         admin_permission: newPermission.admin_permission,
//   //         user_permission: newPermission.user_permission,
//   //         manager_permission: newPermission.manager_permission,
//   //         category: newPermission.category,
//   //       },
//   //     ]);

//   //     setShowAddPermissionModal(false);
//   //     setNewPermission({
//   //       name: '',
//   //       category: 'menu',
//   //       admin_permission: false,
//   //       user_permission: false,
//   //       manager_permission: false,
//   //     });

//   //     await refreshUser();
//   //     toast.success('Permissions saved successfully!', { toastId: 'add-permissions' });

//   //   } catch (error) {
//   //     toast.error('Failed to add permission');
//   //   }
//   // };

//   const menuPermissions = permissions.filter((p) => p.category === 'menu');
//   const actionPermissions = permissions.filter((p) => p.category === 'action');
// const handleSavePermissions = async () => {
//   console.log('Saving permissions...');
//   if (isSaving) return;
//   setIsSaving(true);

//   try {
//     const menuPerms = permissions
//       .filter((p) => p.category === 'menu')
//       .map((p) => ({
//         id: p.id.replace('menu-', ''),
//         admin_permission: p.admin_permission,
//         user_permission: p.user_permission,
//         manager_permission: p.manager_permission,
//       }));

//     const actionPerms = permissions
//       .filter((p) => p.category === 'action')
//       .map((p) => ({
//         id: p.id.replace('action-', ''),
//         admin_permission: p.admin_permission,
//         user_permission: p.user_permission,
//         manager_permission: p.manager_permission,
//       }));

//     await axios.post(
//       'http://127.0.0.1:8000/api/permissions/menu',
//       { permissions: menuPerms },
//       { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
//     );

//     await axios.post(
//       'http://127.0.0.1:8000/api/permissions/action',
//       { permissions: actionPerms },
//       { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
//     );

//     await refreshUser();
//     // toast.success('Permissions saved successfully!', { toastId: 'save-permissions' });
  
//   } catch (error) {
//     toast.error('Failed to save permissions', { toastId: 'save-permissions-error' });
//   } finally {
//     setIsSaving(false);
//   }
// };

// const handleAddPermission = async (e: React.FormEvent) => {
//   e.preventDefault();
//   console.log('Adding permission...');
//   try {
//     const endpoint =
//       newPermission.category === 'menu'
//         ? '/permissions/menu/add'
//         : '/permissions/action/add';

//      const data = {
//         [newPermission.category === 'menu' ? 'menu_name' : 'action_name']: newPermission.name,
//         ...(newPermission.category === 'menu' && {
//           menu_link: newPermission.menu_link, // Include menu_link for menu permissions
//           icon: newPermission.icon, // Include icon for menu permissions
//         }),
//         admin_permission: newPermission.admin_permission,
//         user_permission: newPermission.user_permission,
//         manager_permission: newPermission.manager_permission,
//       };

//     const response = await axios.post(
//       `http://127.0.0.1:8000/api${endpoint}`,
//       data,
//       { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
//     );

//     setPermissions([
//       ...permissions,
//       {
//         id: `${newPermission.category}-${response.data.permission.id}`,
//         name: newPermission.name,
//         admin_permission: newPermission.admin_permission,
//         user_permission: newPermission.user_permission,
//         manager_permission: newPermission.manager_permission,
//         category: newPermission.category,
//       },
//     ]);

//     setShowAddPermissionModal(false);
//     setNewPermission({
//       name: '',
//       category: 'menu',
//       admin_permission: false,
//       user_permission: false,
//       manager_permission: false,
//     });

//     await refreshUser();
//     toast.success('Permission added successfully!', { toastId: 'add-permission' });
//   } catch (error) {
//     toast.error('Failed to add permission', { toastId: 'add-permission-error' });
//   }
// };

// // Remove <ToastContainer> from here
//   const getPermissionIcon = (hasPermission: boolean) =>
//     hasPermission ? (
//       <CheckCircle className="h-5 w-5 text-green-600" />
//     ) : (
//       <XCircle className="h-5 w-5 text-red-600" />
//     );
//   return (
//     <div className="space-y-8">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Permissions Management</h1>
//           <p className="mt-2 text-gray-600">Configure menu and action permissions for different user roles</p>
//         </div>
//         <button
//           onClick={() => setShowAddPermissionModal(true)}
//           className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
//         >
//           <Plus className="h-5 w-5 mr-2" />
//           Add Permission
//         </button>
//       </div>

//       {/* Role Selection */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//         <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
//           <Users className="h-5 w-5 mr-2" />
//           Select User Role
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {rolePermissions.map((role) => (
//             <button
//               key={role.roleId}
//               onClick={() => setSelectedRole(role.roleId)}
//               className={`p-4 rounded-xl border-2 transition-all duration-200 ${selectedRole === role.roleId
//                 ? 'border-blue-500 bg-blue-50 shadow-md'
//                 : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
//                 }`}
//             >
//               <div className="flex items-center justify-center mb-3">
//                 <div className={`p-3 rounded-lg ${selectedRole === role.roleId ? 'bg-blue-500' : 'bg-gray-400'
//                   }`}>
//                   {role.roleId === 'admin' ? (
//                     <Shield className="h-6 w-6 text-white" />
//                   ) : role.roleId === 'manager' ? (
//                     <Users className="h-6 w-6 text-white" />
//                   ) : (
//                     <Users className="h-6 w-6 text-white" />
//                   )}
//                 </div>
//               </div>
//               <div className={`text-lg font-semibold ${selectedRole === role.roleId ? 'text-blue-900' : 'text-gray-900'
//                 }`}>
//                 {role.roleName}
//               </div>
//               <div className="text-sm text-gray-600 mt-1">
//                 {permissions.filter(p => p[`${role.roleId}_permission` as keyof Permission]).length} permissions enabled
//               </div>
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Permissions Configuration */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//         {/* Menu Permissions */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-gray-900 flex items-center">
//               <Eye className="h-5 w-5 mr-2" />
//               Menu Permissions
//             </h3>
//             <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
//               {menuPermissions.filter(p => p[`${selectedRole}_permission` as keyof Permission]).length}/{menuPermissions.length}
//             </span>
//           </div>
//           <div className="space-y-4">
//             {menuPermissions.map((permission) => (
//               <div key={permission.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
//                 <div className="flex-1">
//                   <div className="flex items-center">
//                     {getPermissionIcon(permission[`${selectedRole}_permission` as keyof Permission])}
//                     <div className="ml-3">
//                       <div className="text-sm font-medium text-gray-900">{permission.name}</div>
//                       {permission.description && (
//                         <div className="text-xs text-gray-600 mt-1">{permission.description}</div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => handlePermissionToggle(permission.id, selectedRole)}
//                   className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${permission[`${selectedRole}_permission` as keyof Permission] ? 'bg-blue-600' : 'bg-gray-200'
//                     }`}
//                 >
//                   <span
//                     className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${permission[`${selectedRole}_permission` as keyof Permission] ? 'translate-x-6' : 'translate-x-1'
//                       }`}
//                   />
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Action Permissions */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-gray-900 flex items-center">
//               <Settings className="h-5 w-5 mr-2" />
//               Action Permissions
//             </h3>
//             <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
//               {actionPermissions.filter(p => p[`${selectedRole}_permission` as keyof Permission]).length}/{actionPermissions.length}
//             </span>
//           </div>
//           <div className="space-y-4 max-h-96 overflow-y-auto">
//             {actionPermissions.map((permission) => (
//               <div key={permission.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
//                 <div className="flex-1">
//                   <div className="flex items-center">
//                     {getPermissionIcon(permission[`${selectedRole}_permission` as keyof Permission])}
//                     <div className="ml-3">
//                       <div className="text-sm font-medium text-gray-900">{permission.name}</div>
//                       {permission.description && (
//                         <div className="text-xs text-gray-600 mt-1">{permission.description}</div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => handlePermissionToggle(permission.id, selectedRole)}
//                   className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${permission[`${selectedRole}_permission` as keyof Permission] ? 'bg-green-600' : 'bg-gray-200'
//                     }`}
//                 >
//                   <span
//                     className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${permission[`${selectedRole}_permission` as keyof Permission] ? 'translate-x-6' : 'translate-x-1'
//                       }`}
//                   />
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Save Button */}
//       <div className="flex justify-center">
//         <button
//           onClick={handleSavePermissions}
//           disabled={isSaving || showAddPermissionModal} // Disable during add
//           className={`bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition-colors flex items-center shadow-lg ${isSaving || showAddPermissionModal ? 'opacity-50 cursor-not-allowed' : ''}`}
//         >
//           <Save className="h-5 w-5 mr-2" />
//           Save Permissions
//         </button>
//       </div>
     


//       {/* Add Permission Modal */}
//       {/* {showAddPermissionModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full p-6">
//             <div className="flex items-center mb-6">
//               <div className="bg-blue-100 rounded-lg p-3 mr-4">
//                 <Plus className="h-6 w-6 text-blue-600" />
//               </div>
//               <div>
//                 <h2 className="text-xl font-semibold text-gray-900">Add New Permission</h2>
//                 <p className="text-gray-600">Create a new permission for the system</p>
//               </div>
//             </div>
//             <form onSubmit={handleAddPermission} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Permission Name</label>
//                 <input
//                   type="text"
//                   value={newPermission.name}
//                   onChange={(e) => setNewPermission({ ...newPermission, name: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   placeholder="e.g., View Analytics"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
//                 <select
//                   value={newPermission.category}
//                   onChange={(e) => setNewPermission({ ...newPermission, category: e.target.value as 'menu' | 'action' })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   <option value="menu">Menu Permission</option>
//                   <option value="action">Action Permission</option>
//                 </select>
//               </div>
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Roles</label>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     checked={newPermission.admin_permission}
//                     onChange={(e) => setNewPermission({ ...newPermission, admin_permission: e.target.checked })}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-900">Administrator</span>
//                 </div>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     checked={newPermission.manager_permission}
//                     onChange={(e) => setNewPermission({ ...newPermission, manager_permission: e.target.checked })}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-900">Property Manager</span>
//                 </div>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     checked={newPermission.user_permission}
//                     onChange={(e) => setNewPermission({ ...newPermission, user_permission: e.target.checked })}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-900">Regular User</span>
//                 </div>
//               </div>
//               <div className="flex space-x-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => setShowAddPermissionModal(false)}
//                   className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   Add Permission
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )} */}

//       {showAddPermissionModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full p-6">
//             <div className="flex items-center mb-6">
//               <div className="bg-blue-100 rounded-lg p-3 mr-4">
//                 <Plus className="h-6 w-6 text-blue-600" />
//               </div>
//               <div>
//                 <h2 className="text-xl font-semibold text-gray-900">Add New Permission</h2>
//                 <p className="text-gray-600">Create a new permission for the system</p>
//               </div>
//             </div>
//             <form onSubmit={handleAddPermission} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Permission Name</label>
//                 <input
//                   type="text"
//                   value={newPermission.name}
//                   onChange={(e) => setNewPermission({ ...newPermission, name: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   placeholder="e.g., View Analytics"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
//                 <select
//                   value={newPermission.category}
//                   onChange={(e) =>
//                     setNewPermission({
//                       ...newPermission,
//                       category: e.target.value as 'menu' | 'action',
//                       menu_link: '', // Reset menu_link when category changes
//                       icon: '', // Reset icon when category changes
//                     })
//                   }
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 >
//                   <option value="menu">Menu Permission</option>
//                   <option value="action">Action Permission</option>
//                 </select>
//               </div>
//               {newPermission.category === 'menu' && (
//                 <>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Menu Link</label>
//                     <input
//                       type="text"
//                       value={newPermission.menu_link}
//                       onChange={(e) => setNewPermission({ ...newPermission, menu_link: e.target.value })}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                       placeholder="e.g., /analytics"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
//                     <input
//                       type="text"
//                       value={newPermission.icon}
//                       onChange={(e) => setNewPermission({ ...newPermission, icon: e.target.value })}
//                       className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                       placeholder="e.g., fa-chart-line"
//                     />
//                   </div>
//                 </>
//               )}
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Roles</label>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     checked={newPermission.admin_permission}
//                     onChange={(e) => setNewPermission({ ...newPermission, admin_permission: e.target.checked })}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-900">Administrator</span>
//                 </div>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     checked={newPermission.manager_permission}
//                     onChange={(e) => setNewPermission({ ...newPermission, manager_permission: e.target.checked })}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-900">Property Manager</span>
//                 </div>
//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     checked={newPermission.user_permission}
//                     onChange={(e) => setNewPermission({ ...newPermission, user_permission: e.target.checked })}
//                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//                   />
//                   <span className="ml-2 text-sm text-gray-900">Regular User</span>
//                 </div>
//               </div>
//               <div className="flex space-x-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => setShowAddPermissionModal(false)}
//                   className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   Add Permission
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

// export default Permissions;




import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  Shield,
  Users,
  Settings,
  Eye,
  Plus,
  Save,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from '../contexts/AuthContext';

interface Permission {
  id: string;
  name: string;
  description?: string;
  icon?: string; // New field for icon
  admin_permission: boolean;
  user_permission: boolean;
  manager_permission: boolean;
  category: 'menu' | 'action';
}

interface RolePermission {
  roleId: string;
  roleName: string;
}

const Permissions: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string>('admin');
  const [showAddPermissionModal, setShowAddPermissionModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { refreshUser } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const toastTimeoutRef = useRef<number | null>(null);
  

  const [newPermission, setNewPermission] = useState({
    name: '',
    icon: '', // New field
    category: 'menu' as 'menu' | 'action',
    admin_permission: false,
    user_permission: false,
    manager_permission: false,
  });
  const [permissions, setPermissions] = useState<Permission[]>([]);

  const rolePermissions: RolePermission[] = [
    { roleId: 'admin', roleName: 'Administrator' },
    { roleId: 'manager', roleName: 'Property Manager' },
    { roleId: 'user', roleName: 'Regular User' },
  ];
 const showToast = (message: string, isError: boolean = false) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(message);
    toastTimeoutRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000); // Toast disappears after 3 seconds
  };
  useEffect(() => {
    const fetchPermissions = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/permissions', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });

        const menuPerms = response.data.menu_permissions.map((p: any) => ({
          id: `menu-${p.id}`,
          name: p.menu_name,
          description: p.description,
     
          icon: p.icon, // Include icon
          admin_permission: p.admin_permission,
          user_permission: p.user_permission,
          manager_permission: p.manager_permission,
          category: 'menu',
        }));

        const actionPerms = response.data.action_permissions.map((p: any) => ({
          id: `action-${p.id}`,
          name: p.action_name,
          description: p.description,
          admin_permission: p.admin_permission,
          user_permission: p.user_permission,
          manager_permission: p.manager_permission,
          category: 'action',
        }));

        setPermissions([...menuPerms, ...actionPerms]);
      } catch (error) {
        console.error('Failed to fetch permissions', error);
      }
    };

    fetchPermissions();
  }, []);

  const handlePermissionToggle = (permissionId: string, role: string) => {
    setPermissions((prev) =>
      prev.map((perm) =>
        perm.id === permissionId
          ? {
              ...perm,
              [`${role}_permission`]: !perm[`${role}_permission` as keyof Permission],
            }
          : perm
      )
    );
  };

  // const handleAddPermission = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   console.log('Adding permission...');
  //   try {
  //     const endpoint =
  //       newPermission.category === 'menu'
  //         ? '/permissions/menu/add'
  //         : '/permissions/action/add';

  //     const data = {
  //       [newPermission.category === 'menu' ? 'menu_name' : 'action_name']: newPermission.name,
  //       ...(newPermission.category === 'menu' && {
  //         icon: newPermission.icon, // Include icon for menu permissions
  //       }),
  //       admin_permission: newPermission.admin_permission,
  //       user_permission: newPermission.user_permission,
  //       manager_permission: newPermission.manager_permission,
  //     };

  //     const response = await axios.post(
  //       `http://127.0.0.1:8000/api${endpoint}`,
  //       data,
  //       { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
  //     );

  //     setPermissions([
  //       ...permissions,
  //       {
  //         id: `${newPermission.category}-${response.data.permission.id}`,
  //         name: newPermission.name,
     
  //         icon: newPermission.icon, // Include icon
  //         admin_permission: newPermission.admin_permission,
  //         user_permission: newPermission.user_permission,
  //         manager_permission: newPermission.manager_permission,
  //         category: newPermission.category,
  //       },
  //     ]);

  //     setShowAddPermissionModal(false);
  //     setNewPermission({
  //       name: '',
  //       icon: '', // Reset icon
  //       category: 'menu',
  //       admin_permission: false,
  //       user_permission: false,
  //       manager_permission: false,
  //     });

  //     await refreshUser();
  //     toast.success('Permission added successfully!');
  //   } catch (error) {
  //     toast.error('Failed to add permission', { toastId: 'add-permission-error' });
  //   }
  // };

  // const handleSavePermissions = async () => {
  //   console.log('Saving permissions...');
  //   if (isSaving) return;
  //   setIsSaving(true);

  //   try {
  //     const menuPerms = permissions
  //       .filter((p) => p.category === 'menu')
  //       .map((p) => ({
  //         id: p.id.replace('menu-', ''),
  //         admin_permission: p.admin_permission,
  //         user_permission: p.user_permission,
  //         manager_permission: p.manager_permission,
  //       }));

  //     const actionPerms = permissions
  //       .filter((p) => p.category === 'action')
  //       .map((p) => ({
  //         id: p.id.replace('action-', ''),
  //         admin_permission: p.admin_permission,
  //         user_permission: p.user_permission,
  //         manager_permission: p.manager_permission,
  //       }));

  //     await axios.post(
  //       'http://127.0.0.1:8000/api/permissions/menu',
  //       { permissions: menuPerms },
  //       { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
  //     );

  //     await axios.post(
  //       'http://127.0.0.1:8000/api/permissions/action',
  //       { permissions: actionPerms },
  //       { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
  //     );

  //     await refreshUser();
  //     toast.success('Permissions saved successfully!');
  //   } catch (error) {
  //     toast.error('Failed to save permissions', { toastId: 'save-permissions-error' });
  //   } finally {
  //     setIsSaving(false);
  //   }
  // };

  const handleSavePermissions = async () => {
  if (isSaving) return;
  setIsSaving(true);

  try {
    const menuPerms = permissions
      .filter((p) => p.category === 'menu')
      .map((p) => ({
        id: p.id.replace('menu-', ''),
        admin_permission: p.admin_permission,
        user_permission: p.user_permission,
        manager_permission: p.manager_permission,
      }));

    const actionPerms = permissions
      .filter((p) => p.category === 'action')
      .map((p) => ({
        id: p.id.replace('action-', ''),
        admin_permission: p.admin_permission,
        user_permission: p.user_permission,
        manager_permission: p.manager_permission,
      }));

    await axios.post(
      'http://127.0.0.1:8000/api/permissions/menu',
      { permissions: menuPerms },
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );

    await axios.post(
      'http://127.0.0.1:8000/api/permissions/action',
      { permissions: actionPerms },
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );

    await refreshUser();
  
     showToast('Permission saved successfully!');
  } catch (error) {
    toast.error('Failed to save permissions', { toastId: 'save-permissions-error' });
  } finally {
    setIsSaving(false);
  }
};

const handleAddPermission = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const endpoint =
      newPermission.category === 'menu'
        ? '/permissions/menu/add'
        : '/permissions/action/add';

    const data = {
      [newPermission.category === 'menu' ? 'menu_name' : 'action_name']: newPermission.name,
      ...(newPermission.category === 'menu' && {
        icon: newPermission.icon,
      }),
      admin_permission: newPermission.admin_permission,
      user_permission: newPermission.user_permission,
      manager_permission: newPermission.manager_permission,
    };

    const response = await axios.post(
      `http://127.0.0.1:8000/api${endpoint}`,
      data,
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );

    setPermissions([
      ...permissions,
      {
        id: `${newPermission.category}-${response.data.permission.id}`,
        name: newPermission.name,
        icon: newPermission.icon,
        admin_permission: newPermission.admin_permission,
        user_permission: newPermission.user_permission,
        manager_permission: newPermission.manager_permission,
        category: newPermission.category,
      },
    ]);

    setShowAddPermissionModal(false);
    setNewPermission({
      name: '',
      icon: '',
      category: 'menu',
      admin_permission: false,
      user_permission: false,
      manager_permission: false,
    });

    await refreshUser();
    
     showToast('Permission added successfully!');
  } catch (error) {
    toast.error('Failed to add permission', { toastId: 'add-permission-error' });
  }
};

  const menuPermissions = permissions.filter((p) => p.category === 'menu');
  const actionPermissions = permissions.filter((p) => p.category === 'action');

  const getPermissionIcon = (hasPermission: boolean) =>
    hasPermission ? (
      <CheckCircle className="h-5 w-5 text-green-600" />
    ) : (
      <XCircle className="h-5 w-5 text-red-600" />
    );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Permissions Management</h1>
          <p className="mt-2 text-gray-600">Configure menu and action permissions for different user roles</p>
        </div>
        <button
          onClick={() => setShowAddPermissionModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Permission
        </button>
      </div>

      {/* Role Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Users className="h-5 w-5 mr-2" />
          Select User Role
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rolePermissions.map((role) => (
            <button
              key={role.roleId}
              onClick={() => setSelectedRole(role.roleId)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                selectedRole === role.roleId
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center mb-3">
                <div
                  className={`p-3 rounded-lg ${
                    selectedRole === role.roleId ? 'bg-blue-500' : 'bg-gray-400'
                  }`}
                >
                  {role.roleId === 'admin' ? (
                    <Shield className="h-6 w-6 text-white" />
                  ) : role.roleId === 'manager' ? (
                    <Users className="h-6 w-6 text-white" />
                  ) : (
                    <Users className="h-6 w-6 text-white" />
                  )}
                </div>
              </div>
              <div
                className={`text-lg font-semibold ${
                  selectedRole === role.roleId ? 'text-blue-900' : 'text-gray-900'
                }`}
              >
                {role.roleName}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {permissions.filter((p) => p[`${role.roleId}_permission` as keyof Permission]).length} permissions enabled
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Permissions Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Menu Permissions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Eye className="h-5 w-5 mr-2" />
              Menu Permissions
            </h3>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {menuPermissions.filter((p) => p[`${selectedRole}_permission` as keyof Permission]).length}/
              {menuPermissions.length}
            </span>
          </div>
          {/* <div className="space-y-4"> */}
          {/* <div className="space-y-4 h-full overflow-y-auto"> */}
          <div className="space-y-4 max-h-[1250px] overflow-y-auto">

            {menuPermissions.map((permission) => (
              <div key={permission.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center">
                    {getPermissionIcon(permission[`${selectedRole}_permission` as keyof Permission])}
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">{permission.name}</div>
                      {permission.description && (
                        <div className="text-xs text-gray-600 mt-1">{permission.description}</div>
                      )}
                      {permission.icon && (
                        <div className="text-xs text-gray-600 mt-1">Icon: {permission.icon}</div>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handlePermissionToggle(permission.id, selectedRole)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    permission[`${selectedRole}_permission` as keyof Permission] ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      permission[`${selectedRole}_permission` as keyof Permission] ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Permissions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Action Permissions
            </h3>
            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {actionPermissions.filter((p) => p[`${selectedRole}_permission` as keyof Permission]).length}/
              {actionPermissions.length}
            </span>
          </div>
          {/* <div className="space-y-4 max-h-96 overflow-y-auto"> */}
          {/* <div className="space-y-4 h-full overflow-y-auto"> */}
          <div className="space-y-4 max-h-[1250px] overflow-y-auto">

            {actionPermissions.map((permission) => (
              <div key={permission.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center">
                    {getPermissionIcon(permission[`${selectedRole}_permission` as keyof Permission])}
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">{permission.name}</div>
                      {permission.description && (
                        <div className="text-xs text-gray-600 mt-1">{permission.description}</div>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handlePermissionToggle(permission.id, selectedRole)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    permission[`${selectedRole}_permission` as keyof Permission] ? 'bg-green-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      permission[`${selectedRole}_permission` as keyof Permission] ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-center">
        <button
          onClick={handleSavePermissions}
          disabled={isSaving || showAddPermissionModal}
          className={`bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition-colors flex items-center shadow-lg ${
            isSaving || showAddPermissionModal ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <Save className="h-5 w-5 mr-2" />
          Save Permissions
        </button>
      </div>

      {/* Add Permission Modal */}
      {showAddPermissionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 rounded-lg p-3 mr-4">
                <Plus className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Add New Permission</h2>
                <p className="text-gray-600">Create a new permission for the system</p>
              </div>
            </div>
            <form onSubmit={handleAddPermission} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Permission Name</label>
                <input
                  type="text"
                  value={newPermission.name}
                  onChange={(e) => setNewPermission({ ...newPermission, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., View Analytics"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={newPermission.category}
                  onChange={(e) =>
                    setNewPermission({
                      ...newPermission,
                      category: e.target.value as 'menu' | 'action',
                      icon: '', // Reset icon when category changes
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="menu">Menu Permission</option>
                  <option value="action">Action Permission</option>
                </select>
              </div>
              {newPermission.category === 'menu' && (
                <>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
                    <input
                      type="text"
                      value={newPermission.icon}
                      onChange={(e) => setNewPermission({ ...newPermission, icon: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., fa-chart-line"
                    />
                  </div>
                </>
              )}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Roles</label>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newPermission.admin_permission}
                    onChange={(e) => setNewPermission({ ...newPermission, admin_permission: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Administrator</span>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newPermission.manager_permission}
                    onChange={(e) => setNewPermission({ ...newPermission, manager_permission: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Property Manager</span>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newPermission.user_permission}
                    onChange={(e) => setNewPermission({ ...newPermission, user_permission: e.target.checked })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-900">Regular User</span>
                </div>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddPermissionModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Permission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* <ToastContainer position="top-right" autoClose={3000} /> */}
      {toastMessage && (
        <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
          toastMessage.includes('Failed') ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
        }`}>
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default Permissions;
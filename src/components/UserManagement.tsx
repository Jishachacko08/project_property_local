// import React, { useState, useMemo } from 'react';
// import {
//   UserPlus,
//   Plus,
//   Mail,
//   Shield,
//   User,
//   Edit,
//   Trash2,
//   Calendar,
//   AlertTriangle,
//   Eye,
//   EyeOff,
//   Loader2,
//   Search,
//   Grid3X3,
//   List,

// } from 'lucide-react';
// import { useApp, User as UserType } from '../contexts/AppContext';
// import { toast } from 'react-toastify';
// import { useAuth } from '../contexts/AuthContext'; // Added: Import toast for notifications

// const UserManagement: React.FC = () => {
//   const { users, addUser, deleteUser, updateUser } = useApp();
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [editUser, setEditUser] = useState<UserType | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [userIdToDelete, setUserIdToDelete] = useState<string | null>(null);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);
//   const [errors, setErrors] = useState<{ [key: string]: string }>({});
//   const { user: currentUser } = useAuth();
//   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
//   const [searchTerm, setSearchTerm] = useState('');

//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     username: '',
//     password: '',
//     passwordConfirmation: '',
//     image: '',
//     role: 'user' as UserType['role'],
//   });
//   const filteredUsers = useMemo(() => {
//     return users.filter(
//       (user) =>
//         user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         user.role.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }, [users, searchTerm]);


//   const validateAddForm = () => {
//     const newErrors: { [key: string]: string } = {};
//     if (!formData.name.trim()) newErrors.name = 'Full name is required';
//     if (!formData.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Invalid email format';
//     }
//     if (!formData.username.trim()) newErrors.username = 'Username is required';
//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 8) {
//       newErrors.password = 'Password must be at least 8 characters';
//     }
//     if (!formData.passwordConfirmation) {
//       newErrors.passwordConfirmation = 'Password confirmation is required';
//     } else if (formData.password !== formData.passwordConfirmation) {
//       newErrors.passwordConfirmation = 'Passwords do not match';
//     }
//     if (!formData.role) newErrors.role = 'Role is required';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const validateEditForm = () => {
//     const newErrors: { [key: string]: string } = {};
//     if (!formData.name.trim()) newErrors.name = 'Full name is required';
//     if (!formData.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Invalid email format';
//     }
//     if (!formData.username.trim()) newErrors.username = 'Username is required';
//     if (formData.password && formData.password.length < 8) {
//       newErrors.password = 'Password must be at least 8 characters';
//     }
//     if (formData.password && !formData.passwordConfirmation) {
//       newErrors.passwordConfirmation = 'Password confirmation is required';
//     } else if (formData.password && formData.password !== formData.passwordConfirmation) {
//       newErrors.passwordConfirmation = 'Passwords do not match';
//     }
//     if (!formData.role) newErrors.role = 'Role is required';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     const newErrors = { ...errors };
//     switch (field) {
//       case 'name':
//         newErrors.name = value.trim() ? '' : 'Full name is required';
//         break;
//       case 'email':
//         newErrors.email = value ? (/\S+@\S+\.\S+/.test(value) ? '' : 'Invalid email format') : 'Email is required';
//         newErrors.submit = ''; // Clear server-side error when user types
//         break;
//       case 'username':
//         newErrors.username = value.trim() ? '' : 'Username is required';
//         newErrors.submit = ''; // Clear server-side error when user types
//         break;
//       case 'password':
//         if (showAddModal) {
//           newErrors.password = value ? (value.length >= 8 ? '' : 'Password must be at least 8 characters') : 'Password is required';
//         } else {
//           newErrors.password = value ? (value.length >= 8 ? '' : 'Password must be at least 8 characters') : '';
//         }
//         newErrors.passwordConfirmation = formData.passwordConfirmation
//           ? (value === formData.passwordConfirmation ? '' : 'Passwords do not match')
//           : showAddModal
//             ? 'Password confirmation is required'
//             : '';
//         break;
//       case 'passwordConfirmation':
//         newErrors.passwordConfirmation = value
//           ? value === formData.password
//             ? ''
//             : 'Passwords do not match'
//           : showAddModal
//             ? 'Password confirmation is required'
//             : '';
//         break;
//       case 'role':
//         newErrors.role = value ? '' : 'Role is required';
//         break;
//     }
//     setErrors(newErrors);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateAddForm()) return;
//     setIsLoading(true);
//     try {
//       await addUser({
//         ...formData,
//         avatar: formData.image || '',
//         password_confirmation: formData.passwordConfirmation,
//       });
//       setFormData({
//         name: '',
//         email: '',
//         username: '',
//         password: '',
//         passwordConfirmation: '',
//         role: 'user',
//         image: '',
//       });
//       setErrors({});
//       setShowAddModal(false);
//       toast.success('User added successfully'); // Optional: Success toast
//     } catch (error: any) {
//       console.error('Failed to add user:', error.response?.data || error.message);
//       const serverErrors = error.response?.data?.errors || {};
//       console.log('Server errors:', serverErrors); // Debug: Log server errors
//       const newErrors = {
//         ...errors,
//         email: serverErrors.email ? serverErrors.email[0] : errors.email,
//         username: serverErrors.username ? serverErrors.username[0] : errors.username,
//         submit: serverErrors.email || serverErrors.username ? '' : error.response?.data?.message,
//       };
//       setErrors(newErrors);
//       // Toast notifications for specific errors
//       if (serverErrors.email && serverErrors.email[0]?.includes('taken')) {
//         toast.error('This email is already taken');
//       } else if (serverErrors.username && serverErrors.username[0]?.includes('taken')) {
//         toast.error('This username is already taken');
//       } else {

//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleEditSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!editUser || !validateEditForm()) return;
//     setIsLoading(true);
//     try {
//       await updateUser(editUser.id, {
//         ...formData,
//         avatar: formData.image || editUser.avatar || '',
//         password_confirmation: formData.passwordConfirmation,
//       });
//       setShowEditModal(false);
//       setEditUser(null);
//       setFormData({
//         name: '',
//         email: '',
//         username: '',
//         password: '',
//         passwordConfirmation: '',
//         role: 'user',
//         image: '',
//       });
//       setErrors({});
//       toast.success('User updated successfully'); // Optional: Success toast
//     } catch (error: any) {
//       console.error('Failed to update user:', error.response?.data || error.message);
//       const serverErrors = error.response?.data?.errors || {};
//       console.log('Server errors:', serverErrors); // Debug: Log server errors
//       const newErrors = {
//         ...errors,
//         email: serverErrors.email ? serverErrors.email[0] : errors.email,
//         username: serverErrors.username ? serverErrors.username[0] : errors.username,
//         submit: serverErrors.email || serverErrors.username ? '' : error.response?.data?.message,
//       };
//       setErrors(newErrors);
//       // Toast notifications for specific errors
//       if (serverErrors.email && serverErrors.email[0]?.includes('taken')) {
//         toast.error('This email is already taken');
//       } else if (serverErrors.username && serverErrors.username[0]?.includes('taken')) {
//         toast.error('This username is already taken');
//       } else {

//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleEdit = (user: UserType) => {
//     setEditUser(user);
//     setFormData({
//       name: user.name,
//       email: user.email,
//       username: user.username || '',
//       password: '',
//       passwordConfirmation: '',
//       role: user.role,
//       image: user.avatar || '',
//     });
//     setErrors({});
//     setShowEditModal(true);
//   };

//   // const handleDelete = (id: string) => {
//   //   setUserIdToDelete(id);
//   //   setShowDeleteModal(true);
//   // };

//   const handleDelete = (id: string) => {
//     console.log('Attempting to delete user with ID:', id, 'Current User ID:', currentUser?.id); // Debug
//     if (!currentUser) {
//       console.log('No current user, cannot determine self-deletion');
//       toast.error('Session expired, please log in again');
//       return;
//     }
//     if (Number(id) === currentUser.id) {
//       toast.error('You cannot delete your own account');
//       return;
//     }
//     setUserIdToDelete(id);
//     setShowDeleteModal(true);
//   };




//   const confirmDelete = async () => {
//     if (userIdToDelete) {
//       setIsLoading(true);
//       try {
//         await deleteUser(userIdToDelete);
//         setShowDeleteModal(false);
//         setUserIdToDelete(null);

//       } catch (error) {
//         console.error('Failed to delete user:', error);

//       } finally {
//         setIsLoading(false);
//       }
//     }
//   };

//   const getRoleColor = (role: UserType['role']) => {
//     return role === 'admin' ? 'bg-purple-100 text-purple-800' : role === 'property_manager' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
//   };

//   const getRoleIcon = (role: UserType['role']) => {
//     return role === 'admin' ? Shield : User;
//   };

//   return (
//     <div className="space-y-8">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
//           <p className="mt-2 text-gray-600">Manage system users and their permissions</p>
//         </div>
//         <button
//           onClick={() => setShowAddModal(true)}
//           className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
//           disabled={isLoading}
//         >
//           <Plus className="h-5 w-5 mr-2" />
//           Add User
//         </button>
//       </div>

//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div className="relative flex-1 max-w-md">
//           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//             <Search className="h-5 w-5 text-gray-400" />
//           </div>
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             placeholder="Search users..."
//             disabled={isLoading}
//           />
//         </div>
//         <div className="flex items-center bg-gray-100 rounded-lg p-1">
//           <button
//             onClick={() => setViewMode('grid')}
//             className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === 'grid' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
//               }`}
//             disabled={isLoading}
//           >
//             <Grid3X3 className="h-4 w-4 mr-2" />
//             Grid
//           </button>
//           <button
//             onClick={() => setViewMode('list')}
//             className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
//               }`}
//             disabled={isLoading}
//           >
//             <List className="h-4 w-4 mr-2" />
//             List
//           </button>
//         </div>
//       </div>

//       {/* Users Grid */}
    
//       {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {users.map((user) => {
//           const RoleIcon = getRoleIcon(user.role);
//           const isCurrentUser = currentUser && Number(user.id) === currentUser.id;
//           return (
//             <div key={user.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
//               <div className="flex items-center justify-between mb-4">
//                 <div className="flex items-center">
//                   <img
//                     src={
//                       formData.imagePreview
//                         ? formData.imagePreview
//                         : user.avatar && user.avatar.trim() !== ''
//                           ? `http://127.0.0.1:8000/storage/${user.avatar}`
//                           : 'https://thumb.ac-illust.com/51/51e1c1fc6f50743937e62fca9b942694_t.jpeg'
//                     }
//                     alt={user.name || 'User Avatar'}
//                     className="h-12 w-12 rounded-full object-cover mr-3"
//                   />
//                   <div>
//                     <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
//                     <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${getRoleColor(user.role)}`}>
//                       <RoleIcon className="h-3 w-3 mr-1" />
//                       {user.role}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <div className="flex items-center text-gray-600">
//                   <Mail className="h-4 w-4 mr-2" />
//                   <span className="text-sm">{user.email}</span>
//                 </div>
//                 <div className="flex items-center text-gray-600">
//                   <Calendar className="h-4 w-4 mr-2" />
//                   <span className="text-sm">Joined {user.createdAt.toLocaleDateString()}</span>
//                 </div>
//               </div>

//               <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t">
//                 <button
//                   onClick={() => handleEdit(user)}
//                   className="text-gray-400 hover:text-blue-600 transition-colors"
//                   disabled={isLoading}
//                 >
//                   <Edit className="h-4 w-4" />
//                 </button>
//                 <button
//                   onClick={() => handleDelete(user.id)}
//                   className={`text-gray-400 hover:text-red-600 transition-colors ${isCurrentUser ? 'opacity-50 cursor-not-allowed' : ''}`}
//                   disabled={isLoading}
//                 >
//                   <Trash2 className="h-4 w-4" />
//                 </button>
//               </div>
//             </div>
//           );
//         })}
//       </div> */}
//         {viewMode === 'grid' && (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredUsers.map((user) => {
//             const RoleIcon = getRoleIcon(user.role);
//             const isCurrentUser = currentUser && Number(user.id) === currentUser.id;
//             return (
//               <div
//                 key={user.id}
//                 className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
//               >
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="flex items-center">
//                     <img
//                       src={
//                         formData.imagePreview
//                           ? formData.imagePreview
//                           : user.avatar && user.avatar.trim() !== ''
//                             ? `http://127.0.0.1:8000/storage/${user.avatar}`
//                             : 'https://thumb.ac-illust.com/51/51e1c1fc6f50743937e62fca9b942694_t.jpeg'
//                       }
//                       alt={user.name || 'User Avatar'}
//                       className="h-12 w-12 rounded-full object-cover mr-3"
//                     />
//                     <div>
//                       <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
//                       <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${getRoleColor(user.role)}`}>
//                         <RoleIcon className="h-3 w-3 mr-1" />
//                         {user.role}
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="space-y-3">
//                   <div className="flex items-center text-gray-600">
//                     <Mail className="h-4 w-4 mr-2" />
//                     <span className="text-sm">{user.email}</span>
//                   </div>
//                   <div className="flex items-center text-gray-600">
//                     <Calendar className="h-4 w-4 mr-2" />
//                     <span className="text-sm">Joined {user.createdAt.toLocaleDateString()}</span>
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t">
//                   <button
//                     onClick={() => handleEdit(user)}
//                     className="text-gray-400 hover:text-blue-600 transition-colors"
//                     disabled={isLoading}
//                   >
//                     <Edit className="h-4 w-4" />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(user.id)}
//                     className={`text-gray-400 hover:text-red-600 transition-colors ${isCurrentUser ? 'opacity-50 cursor-not-allowed' : ''}`}
//                     disabled={isLoading || isCurrentUser}
//                   >
//                     <Trash2 className="h-4 w-4" />
//                   </button>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* List View */}
//       {viewMode === 'list' && (
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {filteredUsers.map((user) => {
//                   const RoleIcon = getRoleIcon(user.role);
//                   const isCurrentUser = currentUser && Number(user.id) === currentUser.id;
//                   return (
//                     <tr key={user.id} className="hover:bg-gray-50">
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="flex items-center">
//                           <img
//                             src={
//                               user.avatar && user.avatar.trim() !== ''
//                                 ? `http://127.0.0.1:8000/storage/${user.avatar}`
//                                 : 'https://thumb.ac-illust.com/51/51e1c1fc6f50743937e62fca9b942694_t.jpeg'
//                             }
//                             alt={user.name || 'User Avatar'}
//                             className="h-10 w-10 rounded-full object-cover mr-3"
//                           />
//                           <div className="text-sm font-medium text-gray-900">{user.name}</div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm text-gray-900">{user.email}</div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm text-gray-900">{user.username || '-'}</div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${getRoleColor(user.role)}`}>
//                           <RoleIcon className="h-3 w-3 mr-1" />
//                           {user.role}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm text-gray-900">{user.createdAt.toLocaleDateString()}</div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         <div className="flex items-center space-x-2">
//                           <button
//                             onClick={() => handleEdit(user)}
//                             className="text-gray-400 hover:text-blue-600 transition-colors"
//                             title="Edit User"
//                             disabled={isLoading}
//                           >
//                             <Edit className="h-4 w-4" />
//                           </button>
//                           <button
//                             onClick={() => handleDelete(user.id)}
//                             className={`text-gray-400 hover:text-red-600 transition-colors ${isCurrentUser ? 'opacity-50 cursor-not-allowed' : ''}`}
//                             title="Delete User"
//                             disabled={isLoading || isCurrentUser}
//                           >
//                             <Trash2 className="h-4 w-4" />
//                           </button>
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Empty State */}
//       {filteredUsers.length === 0 && (
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
//           <UserPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//           <h3 className="text-lg font-medium text-gray-900 mb-2">{searchTerm ? 'No users found' : 'No users yet'}</h3>
//           <p className="text-gray-600 mb-4">
//             {searchTerm ? "Try adjusting your search terms to find what you're looking for." : 'Get started by adding your first user to the system.'}
//           </p>
//           {!searchTerm && (
//             <button
//               onClick={() => setShowAddModal(true)}
//               className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//               disabled={isLoading}
//             >
//               Add First User
//             </button>
//           )}
//         </div>
//       )}

//       {/* Add User Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New User</h2>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Full Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.name}
//                   onChange={(e) => handleChange('name', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   required
//                   disabled={isLoading}
//                 />
//                 {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Username <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.username}
//                   onChange={(e) => handleChange('username', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.username ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   required
//                   disabled={isLoading}
//                 />
//                 {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username}</p>}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Email <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="email"
//                   value={formData.email}
//                   onChange={(e) => handleChange('email', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   required
//                   disabled={isLoading}
//                 />
//                 {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
//               </div>
//               <div className="relative">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Password <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type={showPassword ? 'text' : 'password'}
//                   value={formData.password}
//                   onChange={(e) => handleChange('password', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   required
//                   disabled={isLoading}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600"
//                   disabled={isLoading}
//                 >
//                   {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//                 {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
//               </div>
//               <div className="relative">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Confirm Password <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type={showPasswordConfirmation ? 'text' : 'password'}
//                   value={formData.passwordConfirmation}
//                   onChange={(e) => handleChange('passwordConfirmation', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.passwordConfirmation ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   required
//                   disabled={isLoading}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600"
//                   disabled={isLoading}
//                 >
//                   {showPasswordConfirmation ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//                 {errors.passwordConfirmation && <p className="mt-1 text-sm text-red-500">{errors.passwordConfirmation}</p>}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Role <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   value={formData.role}
//                   onChange={(e) => handleChange('role', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.role ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   disabled={isLoading}
//                 >
//                   <option value="user">User</option>
//                   <option value="admin">Admin</option>
//                   <option value="property_manager">Property Manager</option>
//                 </select>
//                 {errors.role && <p className="mt-1 text-sm text-red-500">{errors.role}</p>}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Property Image</label>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => {
//                     if (e.target.files && e.target.files[0]) {
//                       setFormData({ ...formData, image: e.target.files[0] });
//                     }
//                   }}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading}
//                 />
//               </div>
//               {errors.submit && <p className="text-sm text-red-500 text-center">{errors.submit}</p>}
//               <div className="flex space-x-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setShowAddModal(false);
//                     setFormData({
//                       name: '',
//                       email: '',
//                       username: '',
//                       password: '',
//                       passwordConfirmation: '',
//                       role: 'user',
//                       image: '',
//                     });
//                     setErrors({});
//                   }}
//                   className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
//                   disabled={isLoading}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? (
//                     <>
//                       <Loader2 className="h-4 w-4 animate-spin mr-2" />
//                       Adding...
//                     </>
//                   ) : (
//                     'Add User'
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Delete Confirmation Modal */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-sm w-full p-6">
//             <div className="flex items-center justify-center mb-4">
//               <AlertTriangle className="h-8 w-8 text-red-500" />
//             </div>
//             <h2 className="text-lg font-semibold text-gray-900 text-center mb-4">Confirm Deletion</h2>
//             <p className="text-gray-600 text-center mb-6">
//               Are you sure you want to delete this user? This action cannot be undone.
//             </p>
//             <div className="flex space-x-3">
//               <button
//                 onClick={() => {
//                   setShowDeleteModal(false);
//                   setUserIdToDelete(null);
//                 }}
//                 className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
//                 disabled={isLoading}
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={confirmDelete}
//                 className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
//                 disabled={isLoading}
//               >
//                 {isLoading ? (
//                   <>
//                     <Loader2 className="h-4 w-4 animate-spin mr-2" />
//                     Deleting...
//                   </>
//                 ) : (
//                   'OK'
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit User Modal */}
//       {showEditModal && editUser && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Edit User</h2>
//             <form onSubmit={handleEditSubmit} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Full Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.name}
//                   onChange={(e) => handleChange('name', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   required
//                   disabled={isLoading}
//                 />
//                 {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Username <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.username}
//                   onChange={(e) => handleChange('username', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.username ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   required
//                   disabled={isLoading}
//                 />
//                 {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username}</p>}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Email <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="email"
//                   value={formData.email}
//                   onChange={(e) => handleChange('email', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   required
//                   disabled={isLoading}
//                 />
//                 {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
//               </div>
//               <div className="relative">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
//                 <input
//                   type={showPassword ? 'text' : 'password'}
//                   value={formData.password}
//                   onChange={(e) => handleChange('password', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   placeholder="Leave blank to keep current password"
//                   disabled={isLoading}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600"
//                   disabled={isLoading}
//                 >
//                   {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//                 {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
//               </div>
//               <div className="relative">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
//                 <input
//                   type={showPasswordConfirmation ? 'text' : 'password'}
//                   value={formData.passwordConfirmation}
//                   onChange={(e) => handleChange('passwordConfirmation', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.passwordConfirmation ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   placeholder="Leave blank to keep current password"
//                   disabled={isLoading}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600"
//                   disabled={isLoading}
//                 >
//                   {showPasswordConfirmation ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//                 {errors.passwordConfirmation && <p className="mt-1 text-sm text-red-500">{errors.passwordConfirmation}</p>}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Role <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   value={formData.role}
//                   onChange={(e) => handleChange('role', e.target.value)}
//                   className={`w-full px-3 py-2 border ${errors.role ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
//                   disabled={isLoading}
//                 >
//                   <option value="user">User</option>
//                   <option value="admin">Admin</option>
//                   <option value="property_manager">Property Manager</option>
//                 </select>
//                 {errors.role && <p className="mt-1 text-sm text-red-500">{errors.role}</p>}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Property Image</label>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => {
//                     if (e.target.files && e.target.files[0]) {
//                       setFormData({ ...formData, image: e.target.files[0] });
//                     }
//                   }}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading}
//                 />
//               </div>
//               <div className="mt-4">
//                 {formData.image || editUser.avatar ? (
//                   <img
//                     src={
//                       formData.image instanceof File
//                         ? URL.createObjectURL(formData.image)
//                         : `http://127.0.0.1:8000/storage/${editUser.avatar}`
//                     }
//                     alt="Property Preview"
//                     className="w-32 h-32 object-cover rounded"
//                   />
//                 ) : (
//                   <div className="w-48 h-32 flex items-center justify-center bg-gray-100 border border-gray-300 rounded text-gray-500 text-sm">
//                     No image available
//                   </div>
//                 )}
//               </div>
//               {errors.submit && <p className="text-sm text-red-500 text-center">{errors.submit}</p>}
//               <div className="flex space-x-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setShowEditModal(false);
//                     setEditUser(null);
//                     setFormData({
//                       name: '',
//                       email: '',
//                       username: '',
//                       password: '',
//                       passwordConfirmation: '',
//                       role: 'user',
//                       image: '',
//                     });
//                     setErrors({});
//                   }}
//                   className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
//                   disabled={isLoading}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? (
//                     <>
//                       <Loader2 className="h-4 w-4 animate-spin mr-2" />
//                       Updating...
//                     </>
//                   ) : (
//                     'Update User'
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserManagement;






import React, { useState, useMemo } from 'react';
import {
  UserPlus,
  Plus,
  Mail,
  Shield,
  User,
  Edit,
  Trash2,
  Calendar,
  AlertTriangle,
  Eye,
  EyeOff,
  Loader2,
  Search,
  Grid3X3,
  List,
} from 'lucide-react';
import { useApp, User as UserType } from '../contexts/AppContext';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';

const UserManagement: React.FC = () => {
  const { users, addUser, deleteUser, updateUser } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editUser, setEditUser] = useState<UserType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userIdToDelete, setUserIdToDelete] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const { user: currentUser } = useAuth();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    passwordConfirmation: '',
    image: '',
    role: 'user' as UserType['role'],
  });

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const validateAddForm = (formDataToValidate = formData) => {
    const newErrors: { [key: string]: string } = {};
    if (!formDataToValidate.name.trim()) newErrors.name = 'Full name is required';
    if (!formDataToValidate.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formDataToValidate.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formDataToValidate.username.trim()) newErrors.username = 'Username is required';
    if (!formDataToValidate.password) {
      newErrors.password = 'Password is required';
    } else if (formDataToValidate.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    if (!formDataToValidate.passwordConfirmation) {
      newErrors.passwordConfirmation = 'Password confirmation is required';
    } else if (formDataToValidate.password !== formDataToValidate.passwordConfirmation) {
      newErrors.passwordConfirmation = 'Passwords do not match';
    }
    if (!formDataToValidate.role) newErrors.role = 'Role is required';
    return newErrors;
  };

  const validateEditForm = (formDataToValidate = formData) => {
    const newErrors: { [key: string]: string } = {};
    if (!formDataToValidate.name.trim()) newErrors.name = 'Full name is required';
    if (!formDataToValidate.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formDataToValidate.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formDataToValidate.username.trim()) newErrors.username = 'Username is required';
    if (formDataToValidate.password && formDataToValidate.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    if (formDataToValidate.password && !formDataToValidate.passwordConfirmation) {
      newErrors.passwordConfirmation = 'Password confirmation is required';
    } else if (formDataToValidate.password && formDataToValidate.password !== formDataToValidate.passwordConfirmation) {
      newErrors.passwordConfirmation = 'Passwords do not match';
    }
    if (!formDataToValidate.role) newErrors.role = 'Role is required';
    return newErrors;
  };

  const handleChange = (field: string, value: string) => {
    const updatedFormData = { ...formData, [field]: value };
    setFormData(updatedFormData);

    // Real-time validation for password mismatch using the updated state
    const newErrors = { ...errors };
    if (field === 'password' || field === 'passwordConfirmation') {
      if (updatedFormData.password && updatedFormData.passwordConfirmation && updatedFormData.password !== updatedFormData.passwordConfirmation) {
        newErrors.passwordConfirmation = 'Passwords do not match';
      } else {
        newErrors.passwordConfirmation = '';
      }
    }
    setErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAddForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setIsLoading(true);
    try {
      await addUser({
        ...formData,
        avatar: formData.image || '',
        password_confirmation: formData.passwordConfirmation,
      });
      setFormData({
        name: '',
        email: '',
        username: '',
        password: '',
        passwordConfirmation: '',
        role: 'user',
        image: '',
      });
      setErrors({});
      setShowAddModal(false);
      toast.success('User added successfully');
    } catch (error: any) {
      console.error('Failed to add user:', error.response?.data || error.message);
      const serverErrors = error.response?.data?.errors || {};
      const newErrors = {
        ...errors,
        email: serverErrors.email ? serverErrors.email[0] : errors.email,
        username: serverErrors.username ? serverErrors.username[0] : errors.username,
        submit: serverErrors.email || serverErrors.username ? '' : error.response?.data?.message || 'Failed to add user',
      };
      setErrors(newErrors);
      if (serverErrors.email && serverErrors.email[0]?.includes('taken')) {
        toast.error('This email is already taken');
      } else if (serverErrors.username && serverErrors.username[0]?.includes('taken')) {
        toast.error('This username is already taken');
      } else {
        toast.error('Failed to add user');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editUser) return;
    const validationErrors = validateEditForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setIsLoading(true);
    try {
      await updateUser(editUser.id, {
        ...formData,
        avatar: formData.image || editUser.avatar || '',
        password_confirmation: formData.passwordConfirmation,
      });
      setShowEditModal(false);
      setEditUser(null);
      setFormData({
        name: '',
        email: '',
        username: '',
        password: '',
        passwordConfirmation: '',
        role: 'user',
        image: '',
      });
      setErrors({});
      toast.success('User updated successfully');
    } catch (error: any) {
      console.error('Failed to update user:', error.response?.data || error.message);
      const serverErrors = error.response?.data?.errors || {};
      const newErrors = {
        ...errors,
        email: serverErrors.email ? serverErrors.email[0] : errors.email,
        username: serverErrors.username ? serverErrors.username[0] : errors.username,
        submit: serverErrors.email || serverErrors.username ? '' : error.response?.data?.message || 'Failed to update user',
      };
      setErrors(newErrors);
      if (serverErrors.email && serverErrors.email[0]?.includes('taken')) {
        toast.error('This email is already taken');
      } else if (serverErrors.username && serverErrors.username[0]?.includes('taken')) {
        toast.error('This username is already taken');
      } else {
        toast.error('Failed to update user');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (user: UserType) => {
    setEditUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      username: user.username || '',
      password: '',
      passwordConfirmation: '',
      role: user.role,
      image: user.avatar || '',
    });
    setErrors({});
    setShowEditModal(true);
  };

  const handleDelete = (id: string) => {
    console.log('Attempting to delete user with ID:', id, 'Current User ID:', currentUser?.id);
    if (!currentUser) {
      console.log('No current user, cannot determine self-deletion');
      toast.error('Session expired, please log in again');
      return;
    }
    if (Number(id) === currentUser.id) {
      toast.error('You cannot delete your own account');
      return;
    }
    setUserIdToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (userIdToDelete) {
      setIsLoading(true);
      try {
        await deleteUser(userIdToDelete);
        setShowDeleteModal(false);
        setUserIdToDelete(null);
        toast.success('User deleted successfully');
      } catch (error) {
        console.error('Failed to delete user:', error);
        toast.error('Failed to delete user');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const getRoleColor = (role: UserType['role']) => {
    return role === 'admin' ? 'bg-purple-100 text-purple-800' : role === 'property_manager' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
  };

  const getRoleIcon = (role: UserType['role']) => {
    return role === 'admin' ? Shield : User;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="mt-2 text-gray-600">Manage system users and their permissions</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          disabled={isLoading}
        >
          <Plus className="h-5 w-5 mr-2" />
          Add User
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Search users..."
            disabled={isLoading}
          />
        </div>
        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'grid' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
            disabled={isLoading}
          >
            <Grid3X3 className="h-4 w-4 mr-2" />
            Grid
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
            }`}
            disabled={isLoading}
          >
            <List className="h-4 w-4 mr-2" />
            List
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => {
            const RoleIcon = getRoleIcon(user.role);
            const isCurrentUser = currentUser && Number(user.id) === currentUser.id;
            return (
              <div
                key={user.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <img
                      src={
                        formData.imagePreview
                          ? formData.imagePreview
                          : user.avatar && user.avatar.trim() !== ''
                            ? `http://127.0.0.1:8000/storage/${user.avatar}`
                            : 'https://thumb.ac-illust.com/51/51e1c1fc6f50743937e62fca9b942694_t.jpeg'
                      }
                      alt={user.name || 'User Avatar'}
                      className="h-12 w-12 rounded-full object-cover mr-3"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${getRoleColor(user.role)}`}>
                        <RoleIcon className="h-3 w-3 mr-1" />
                        {user.role}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <Mail className="h-4 w-4 mr-2" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="text-sm">Joined {user.createdAt.toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t">
                  <button
                    onClick={() => handleEdit(user)}
                    className="text-gray-400 hover:text-blue-600 transition-colors"
                    disabled={isLoading}
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className={`text-gray-400 hover:text-red-600 transition-colors ${isCurrentUser ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={isLoading || isCurrentUser}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => {
                  const RoleIcon = getRoleIcon(user.role);
                  const isCurrentUser = currentUser && Number(user.id) === currentUser.id;
                  return (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img
                            src={
                              user.avatar && user.avatar.trim() !== ''
                                ? `http://127.0.0.1:8000/storage/${user.avatar}`
                                : 'https://thumb.ac-illust.com/51/51e1c1fc6f50743937e62fca9b942694_t.jpeg'
                            }
                            alt={user.name || 'User Avatar'}
                            className="h-10 w-10 rounded-full object-cover mr-3"
                          />
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{user.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{user.username || '-'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${getRoleColor(user.role)}`}>
                          <RoleIcon className="h-3 w-3 mr-1" />
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{user.createdAt.toLocaleDateString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEdit(user)}
                            className="text-gray-400 hover:text-blue-600 transition-colors"
                            title="Edit User"
                            disabled={isLoading}
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(user.id)}
                            className={`text-gray-400 hover:text-red-600 transition-colors ${isCurrentUser ? 'opacity-50 cursor-not-allowed' : ''}`}
                            title="Delete User"
                            disabled={isLoading || isCurrentUser}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredUsers.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <UserPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">{searchTerm ? 'No users found' : 'No users yet'}</h3>
          <p className="text-gray-600 mb-4">
            {searchTerm ? "Try adjusting your search terms to find what you're looking for." : 'Get started by adding your first user to the system.'}
          </p>
          {!searchTerm && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              disabled={isLoading}
            >
              Add First User
            </button>
          )}
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New User</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                  disabled={isLoading}
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleChange('username', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.username ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                  disabled={isLoading}
                />
                {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                  disabled={isLoading}
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
                {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <input
                  type={showPasswordConfirmation ? 'text' : 'password'}
                  value={formData.passwordConfirmation}
                  onChange={(e) => handleChange('passwordConfirmation', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.passwordConfirmation ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600"
                  disabled={isLoading}
                >
                  {showPasswordConfirmation ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
                {errors.passwordConfirmation && <p className="mt-1 text-sm text-red-500">{errors.passwordConfirmation}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => handleChange('role', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.role ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  disabled={isLoading}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="property_manager">Property Manager</option>
                </select>
                {errors.role && <p className="mt-1 text-sm text-red-500">{errors.role}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setFormData({ ...formData, image: e.target.files[0] });
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                />
              </div>
              {errors.submit && <p className="text-sm text-red-500 text-center">{errors.submit}</p>}
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setFormData({
                      name: '',
                      email: '',
                      username: '',
                      password: '',
                      passwordConfirmation: '',
                      role: 'user',
                      image: '',
                    });
                    setErrors({});
                  }}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                  disabled={isLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Adding...
                    </>
                  ) : (
                    'Add User'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6">
            <div className="flex items-center justify-center mb-4">
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 text-center mb-4">Confirm Deletion</h2>
            <p className="text-gray-600 text-center mb-6">
              Are you sure you want to delete this user? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setUserIdToDelete(null);
                }}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Deleting...
                  </>
                ) : (
                  'OK'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && editUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Edit User</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                  disabled={isLoading}
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => handleChange('username', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.username ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                  disabled={isLoading}
                />
                {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                  disabled={isLoading}
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="Leave blank to keep current password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
                {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <input
                  type={showPasswordConfirmation ? 'text' : 'password'}
                  value={formData.passwordConfirmation}
                  onChange={(e) => handleChange('passwordConfirmation', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.passwordConfirmation ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="Leave blank to keep current password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center mt-6 text-gray-400 hover:text-gray-600"
                  disabled={isLoading}
                >
                  {showPasswordConfirmation ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
                {errors.passwordConfirmation && <p className="mt-1 text-sm text-red-500">{errors.passwordConfirmation}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => handleChange('role', e.target.value)}
                  className={`w-full px-3 py-2 border ${errors.role ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  disabled={isLoading}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="property_manager">Property Manager</option>
                </select>
                {errors.role && <p className="mt-1 text-sm text-red-500">{errors.role}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Profile Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setFormData({ ...formData, image: e.target.files[0] });
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                />
              </div>
              <div className="mt-4">
                {formData.image || editUser.avatar ? (
                  <img
                    src={
                      formData.image instanceof File
                        ? URL.createObjectURL(formData.image)
                        : `http://127.0.0.1:8000/storage/${editUser.avatar}`
                    }
                    alt="Profile Preview"
                    className="w-32 h-32 object-cover rounded"
                  />
                ) : (
                  <div className="w-32 h-32 flex items-center justify-center bg-gray-100 border border-gray-300 rounded text-gray-500 text-sm">
                    No image available
                  </div>
                )}
              </div>
              {errors.submit && <p className="text-sm text-red-500 text-center">{errors.submit}</p>}
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setEditUser(null);
                    setFormData({
                      name: '',
                      email: '',
                      username: '',
                      password: '',
                      passwordConfirmation: '',
                      role: 'user',
                      image: '',
                    });
                    setErrors({});
                  }}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                  disabled={isLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Updating...
                    </>
                  ) : (
                    'Update User'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;






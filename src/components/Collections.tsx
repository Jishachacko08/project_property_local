// import React, { useState } from 'react';
// import {
//   DollarSign,
//   Plus,
//   Calendar,
//   CheckCircle,
//   AlertTriangle,
//   Clock,
//   CreditCard,
//   Banknote,
//   Wallet,
//   Receipt,
//   Edit,
//   Trash2,
//   Loader2,
// } from 'lucide-react';
// import { useApp, Collection } from '../contexts/AppContext';
// import { useAuth } from '../contexts/AuthContext';

// const initialFormData = {
//   tenantId: '',
//   propertyId: '',
//   amount: '',
//   dueDate: '',
//   status: 'pending' as Collection['status'],
//   method: 'neft' as Collection['method'],
//   notes: '',
// };
// const Collections: React.FC = () => {
//   const { tenants, properties, collections, addCollection, updateCollection, deleteCollection } = useApp();
//   const { user } = useAuth();
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);
//   const [showToast, setShowToast] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');
//   const [formData, setFormData] = useState(initialFormData);
//   const [isLoading, setIsLoading] = useState(false);
//   // Added: State for submission status toast, consistent with other components
//   const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);

//   // Helper function to reset formData to initial values
//   const resetFormData = () => {
//     setFormData(initialFormData);
//   };
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     // Added: Validation for required fields
//     if (!formData.tenantId || !formData.propertyId || !formData.amount || !formData.dueDate) {
//       setSubmissionStatus('Please fill in all required fields.');
//       setTimeout(() => setSubmissionStatus(null), 3000);
//       return;
//     }
//     setIsLoading(true);
//     try {
//       await addCollection({
//         ...formData,
//         amount: parseFloat(formData.amount),
//         dueDate: new Date(formData.dueDate),
//         paidDate: formData.status === 'paid' ? new Date() : undefined
//       });
//       // Added: Success toast for add collection
//       setSubmissionStatus('Collection added successfully!');
//       resetFormData();
//       setShowAddModal(false);
//     } catch (error) {
//       console.error('Error adding collection:', error);
//       setSubmissionStatus('Failed to add collection. Please try again.');
//     } finally {
//       setIsLoading(false);
//       // Added: Clear submission status after 3 seconds
//       setTimeout(() => setSubmissionStatus(null), 3000);
//     }
//   };
//   const showToastMessage = (message: string) => {
//     setToastMessage(message);
//     setShowToast(true);
//     setTimeout(() => setShowToast(false), 3000);
//   };
//   const handleEditSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!selectedCollection) return;
//     // Added: Validation for required fields
//     if (!formData.tenantId || !formData.propertyId || !formData.amount || !formData.dueDate) {
//       setSubmissionStatus('Please fill in all required fields.');
//       setTimeout(() => setSubmissionStatus(null), 3000);
//       return;
//     }
//     setIsLoading(true);
//     try {
//       await updateCollection(selectedCollection.id, {
//         ...formData,
//         amount: parseFloat(formData.amount),
//         dueDate: new Date(formData.dueDate),
//         paidDate: formData.status === 'paid' ? new Date() : undefined
//       });
//       // Added: Success toast for update collection
//       setSubmissionStatus('Collection updated successfully!');
//       setShowEditModal(false);
//       setSelectedCollection(null);
//     } catch (error) {
//       console.error('Error updating collection:', error);
//       setSubmissionStatus('Failed to update collection.');
//     } finally {
//       setIsLoading(false);
//       // Added: Clear submission status after 3 seconds
//       setTimeout(() => setSubmissionStatus(null), 3000);
//     }
//   };
//   const handleEditCollection = (collection: Collection) => {
//     setSelectedCollection(collection);
//     setFormData({
//       tenantId: collection.tenantId,
//       propertyId: collection.propertyId,
//       amount: collection.amount.toString(),
//       dueDate: collection.dueDate.toISOString().split('T')[0],
//       status: collection.status,
//       method: collection.method || 'neft',
//       notes: collection.notes || ''
//     });
//     setShowEditModal(true);
//   };

//   const handleDeleteCollection = (collection: Collection) => {
//     setSelectedCollection(collection);
//     setShowDeleteModal(true);
//   };

//   const confirmDelete = async () => {
//     if (!selectedCollection) return;
//     // Added: Set loading state for delete operation
//     setIsLoading(true);
//     try {
//       await deleteCollection(selectedCollection.id);
//       // Added: Success toast for delete collection
//       setSubmissionStatus('Collection deleted successfully!');
//       setShowDeleteModal(false);
//       setSelectedCollection(null);
//       resetFormData();
//     } catch (error) {
//       console.error('Error deleting collection:', error);
//       setSubmissionStatus('Failed to delete collection.');
//     } finally {
//       setIsLoading(false);
//       // Added: Clear submission status after 3 seconds
//       setTimeout(() => setSubmissionStatus(null), 3000);
//     }
//   };
//   const handleStatusChange = (collectionId: string, status: Collection['status']) => {
//     const existing = collections.find(c => c.id === collectionId);
//     if (!existing) return;

//     updateCollection(collectionId, {
//       tenantId: existing.tenantId,
//       propertyId: existing.propertyId,
//       agreementId: existing.agreementId,
//       amount: existing.amount,
//       dueDate: existing.dueDate,
//       method: existing.method,
//       notes: existing.notes,
//       status,
//       paidDate: status === 'paid' ? new Date() : undefined
//     });
//   };


//   const getTenantName = (tenantId: string) => {
//     const tenant = tenants.find(t => t.id === tenantId);
//     return tenant?.name || 'Unknown Tenant';
//   };

//   const getPropertyName = (propertyId: string) => {
//     const property = properties.find(p => p.id === propertyId);
//     return property?.name || 'Unknown Property';
//   };

//   const getStatusIcon = (status: Collection['status']) => {
//     switch (status) {
//       case 'paid': return CheckCircle;
//       case 'overdue': return AlertTriangle;
//       case 'pending': return Clock;
//       default: return Clock;
//     }
//   };

//   const getStatusColor = (status: Collection['status']) => {
//     switch (status) {
//       case 'paid': return 'bg-green-100 text-green-800';
//       case 'overdue': return 'bg-red-100 text-red-800';
//       case 'pending': return 'bg-orange-100 text-orange-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const getMethodIcon = (method: Collection['method']) => {
//     switch (method) {
//       case 'cash': return Banknote;
//       case 'check': return Receipt;
//       case 'neft': return Wallet;
//       case 'rtgs': return CreditCard;
//       default: return DollarSign;
//     }
//   };

//   const totalCollected = collections.filter(c => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0);
//   const totalPending = collections.filter(c => c.status === 'pending').reduce((sum, c) => sum + c.amount, 0);
//   const totalOverdue = collections.filter(c => c.status === 'overdue').reduce((sum, c) => sum + c.amount, 0);

//   return (
//     <div className="space-y-8">
//       {/* Added: Submission Status Toast, consistent with other components */}
//       {submissionStatus && (
//         <div
//           className={`fixed top-4 right-4 px-4 py-2 rounded-lg shadow-lg z-50 text-white ${
//             submissionStatus.includes('successfully') ? 'bg-green-600' : 'bg-red-600'
//           }`}
//         >
//           {submissionStatus}
//         </div>
//       )}
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Collections</h1>
//           <p className="mt-2 text-gray-600">Track rent payments and manage collections</p>
//         </div>
//         <button
//           onClick={() => {
//             setShowAddModal(true);
//             resetFormData();
//           }}
//           className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
//           disabled={isLoading} // Added: Disable button during loading
//         >
//           <Plus className="h-5 w-5 mr-2" />
//           Add Collection
//         </button>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <div className="flex items-center">
//             <div className="bg-green-500 rounded-lg p-3">
//               <CheckCircle className="h-6 w-6 text-white" />
//             </div>
//             <div className="ml-4">
//               <div className="text-sm font-medium text-gray-500">Total Collected</div>
//               <div className="text-2xl font-bold text-gray-900">${totalCollected.toLocaleString()}</div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <div className="flex items-center">
//             <div className="bg-orange-500 rounded-lg p-3">
//               <Clock className="h-6 w-6 text-white" />
//             </div>
//             <div className="ml-4">
//               <div className="text-sm font-medium text-gray-500">Pending</div>
//               <div className="text-2xl font-bold text-gray-900">${totalPending.toLocaleString()}</div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <div className="flex items-center">
//             <div className="bg-red-500 rounded-lg p-3">
//               <AlertTriangle className="h-6 w-6 text-white" />
//             </div>
//             <div className="ml-4">
//               <div className="text-sm font-medium text-gray-500">Overdue</div>
//               <div className="text-2xl font-bold text-gray-900">${totalOverdue.toLocaleString()}</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Collections Table */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
//         <div className="px-6 py-4 border-b">
//           <h2 className="text-lg font-semibold text-gray-900">All Collections</h2>
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {collections.map((collection) => {
//                 const StatusIcon = getStatusIcon(collection.status);
//                 const MethodIcon = getMethodIcon(collection.method);
//                 return (
//                   <tr key={collection.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm font-medium text-gray-900">{getTenantName(collection.tenantId)}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">{getPropertyName(collection.propertyId)}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm font-medium text-gray-900">${collection.amount.toLocaleString()}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">{collection.dueDate.toLocaleDateString()}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(collection.status)}`}>
//                         <StatusIcon className="h-3 w-3 mr-1" />
//                         {collection.status}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center text-sm text-gray-900">
//                         <MethodIcon className="h-4 w-4 mr-2" />
//                         {collection.method || 'N/A'}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       <div className="flex items-center justify-between w-full">
//                         <div className="text-green-600">
//                           {collection.status !== 'paid' ? (
//                             <button
//                               onClick={() => handleStatusChange(collection.id, 'paid')}
//                               className="hover:text-green-900"
//                               disabled={isLoading} // Added: Disable during loading
//                             >
//                               Mark Paid
//                             </button>
//                           ) : (
//                             <span>
//                               Paid on {collection.paidDate?.toLocaleDateString()}
//                             </span>
//                           )}
//                         </div>

//                         {user?.role === 'admin' && (
//                           <div className="flex items-center gap-2 ml-4">
//                             <button
//                               onClick={() => handleEditCollection(collection)}
//                               className="text-gray-400 hover:text-blue-600 transition-colors"
//                               title="Edit Collection"
//                               disabled={isLoading} // Added: Disable during loading
//                             >
//                               <Edit className="h-4 w-4" />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteCollection(collection)}
//                               className="text-gray-400 hover:text-red-600 transition-colors"
//                               title="Delete Collection"
//                               disabled={isLoading} // Added: Disable during loading
//                             >
//                               <Trash2 className="h-4 w-4" />
//                             </button>
//                           </div>
//                         )}
//                       </div>
//                     </td>

//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Add Collection Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Collection</h2>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Tenant <span className="text-red-500">*</span></label>
//                 <select
//                   value={formData.tenantId}
//                   onChange={(e) => setFormData({ ...formData, tenantId: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="">Select a tenant</option>
//                   {tenants.map(tenant => (
//                     <option key={tenant.id} value={tenant.id}>{tenant.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Property <span className="text-red-500">*</span></label>
//                 <select
//                   value={formData.propertyId}
//                   onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="">Select a property</option>
//                   {properties.map(property => (
//                     <option key={property.id} value={property.id}>{property.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Amount <span className="text-red-500">*</span></label>
//                 <input
//                   type="number"
//                   value={formData.amount}
//                   onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Due Date <span className="text-red-500">*</span></label>
//                 <input
//                   type="date"
//                   value={formData.dueDate}
//                   onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Status <span className="text-red-500">*</span></label>
//                 <select
//                   value={formData.status}
//                   onChange={(e) => setFormData({ ...formData, status: e.target.value as Collection['status'] })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="pending">Pending</option>
//                   <option value="paid">Paid</option>
//                   <option value="overdue">Overdue</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method <span className="text-red-500">*</span></label>
//                 <select
//                   value={formData.method}
//                   onChange={(e) => setFormData({ ...formData, method: e.target.value as Collection['method'] })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="neft">NEFT</option>
//                   <option value="cash">Cash</option>
//                   <option value="check">Check</option>
//                   <option value="rtgs">RTGS</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
//                 <textarea
//                   value={formData.notes}
//                   onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   rows={3}
//                   disabled={isLoading} // Added: Disable input during loading
//                 />
//               </div>
//               <div className="flex space-x-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setShowAddModal(false);
//                     resetFormData();
//                   }}
//                   className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
//                   disabled={isLoading} // Added: Disable button during loading
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
//                   disabled={isLoading} // Added: Disable button during loading
//                 >
//                   {/* Added: Loader for add collection button */}
//                   {isLoading ? (
//                     <>
//                       <Loader2 className="h-4 w-4 animate-spin mr-2" />
//                       Submitting...
//                     </>
//                   ) : (
//                     'Add Collection'
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//       {/* Edit Collection Modal */}
//       {showEditModal && selectedCollection && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Edit Collection</h2>
//             <form onSubmit={handleEditSubmit} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Tenant <span className="text-red-500">*</span></label>
//                 <select
//                   value={formData.tenantId}
//                   onChange={(e) => setFormData({ ...formData, tenantId: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="">Select a tenant</option>
//                   {tenants.map(tenant => (
//                     <option key={tenant.id} value={tenant.id}>{tenant.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Property <span className="text-red-500">*</span></label>
//                 <select
//                   value={formData.propertyId}
//                   onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="">Select a property</option>
//                   {properties.map(property => (
//                     <option key={property.id} value={property.id}>{property.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Amount <span className="text-red-500">*</span></label>
//                 <input
//                   type="number"
//                   value={formData.amount}
//                   onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Due Date <span className="text-red-500">*</span></label>
//                 <input
//                   type="date"
//                   value={formData.dueDate}
//                   onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Status <span className="text-red-500">*</span></label>
//                 <select
//                   value={formData.status}
//                   onChange={(e) => setFormData({ ...formData, status: e.target.value as Collection['status'] })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="pending">Pending</option>
//                   <option value="paid">Paid</option>
//                   <option value="overdue">Overdue</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method <span className="text-red-500">*</span></label>
//                 <select
//                   value={formData.method}
//                   onChange={(e) => setFormData({ ...formData, method: e.target.value as Collection['method'] })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="neft">NEFT</option>
//                   <option value="cash">Cash</option>
//                   <option value="check">Check</option>
//                   <option value="rtgs">RTGS</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
//                 <textarea
//                   value={formData.notes}
//                   onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   rows={3}
//                   disabled={isLoading} // Added: Disable input during loading
//                 />
//               </div>
//               <div className="flex space-x-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setShowEditModal(false);
//                     setSelectedCollection(null);
//                     resetFormData();
//                   }}
//                   className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
//                   disabled={isLoading} // Added: Disable button during loading
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
//                   disabled={isLoading} // Added: Disable button during loading
//                 >
//                   {/* Added: Loader for update collection button */}
//                   {isLoading ? (
//                     <>
//                       <Loader2 className="h-4 w-4 animate-spin mr-2" />
//                       Updating...
//                     </>
//                   ) : (
//                     'Update Collection'
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Delete Confirmation Modal */}
//       {showDeleteModal && selectedCollection && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Delete Collection</h2>
//             <p className="text-gray-600 mb-6">
//               Are you sure you want to delete this collection for <strong>{getTenantName(selectedCollection.tenantId)}</strong>? This action cannot be undone.
//             </p>
//             <div className="flex space-x-3">
//               <button
//                 onClick={() => {
//                   setShowDeleteModal(false);
//                   setSelectedCollection(null);
//                   resetFormData();
//                 }}
//                 className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
//                 disabled={isLoading} // Added: Disable button during loading
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={confirmDelete}
//                 className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
//                 disabled={isLoading} // Added: Disable button during loading
//               >
//                 {/* Added: Loader for delete button */}
//                 {isLoading ? (
//                   <>
//                     <Loader2 className="h-4 w-4 animate-spin mr-2" />
//                     Deleting...
//                   </>
//                 ) : (
//                   'Delete'
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Collections;










import React, { useState, useEffect } from 'react';
import {
  DollarSign,
  Plus,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  CreditCard,
  Banknote,
  Wallet,
  Receipt,
  Edit,
  Trash2,
  Loader2,
} from 'lucide-react';
import { useApp, Collection } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';

const initialFormData = {
  tenantId: '',
  propertyId: '',
  amount: '',
  dueDate: '',
  status: 'pending' as Collection['status'],
  method: 'neft' as Collection['method'],
  notes: '',
};

const Collections: React.FC = () => {
  const { tenants, properties, collections, addCollection, updateCollection, deleteCollection, formatCurrency } = useApp();
  const { user } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialFormData);
  const [isLoading, setIsLoading] = useState(false);

  // New: State for filter inputs
  const [filter, setFilter] = useState({
    tenantId: '',
    propertyId: '',
    status: '' as Collection['status'] | '',
    method: '' as Collection['method'] | '',
    dueDateStart: '',
    dueDateEnd: '',
  });

  // New: State for filtered collections
  const [filteredCollections, setFilteredCollections] = useState<Collection[]>(collections);

  // New: Effect to apply filters whenever filter state or collections change
  useEffect(() => {
    let result = [...collections];

    // Filter by tenantId
    if (filter.tenantId) {
      result = result.filter((c) => c.tenantId === filter.tenantId);
    }

    // Filter by propertyId
    if (filter.propertyId) {
      result = result.filter((c) => c.propertyId === filter.propertyId);
    }

    // Filter by status
    if (filter.status) {
      result = result.filter((c) => c.status === filter.status);
    }

    // Filter by method
    if (filter.method) {
      result = result.filter((c) => c.method === filter.method);
    }

    // Filter by due date range
    if (filter.dueDateStart || filter.dueDateEnd) {
      result = result.filter((c) => {
        const dueDate = new Date(c.dueDate).setHours(0, 0, 0, 0);
        const startDate = filter.dueDateStart ? new Date(filter.dueDateStart).setHours(0, 0, 0, 0) : -Infinity;
        const endDate = filter.dueDateEnd ? new Date(filter.dueDateEnd).setHours(23, 59, 59, 999) : Infinity;
        return dueDate >= startDate && dueDate <= endDate;
      });
    }

    setFilteredCollections(result);
  }, [filter, collections]);

  // Helper function to reset formData to initial values
  const resetFormData = () => {
    setFormData(initialFormData);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.tenantId || !formData.propertyId || !formData.amount || !formData.dueDate) {
      setSubmissionStatus('Please fill in all required fields.');
      setTimeout(() => setSubmissionStatus(null), 3000);
      return;
    }
    setIsLoading(true);
    try {
      await addCollection({
        ...formData,
        amount: parseFloat(formData.amount),
        dueDate: new Date(formData.dueDate),
        paidDate: formData.status === 'paid' ? new Date() : undefined,
      });
      setSubmissionStatus('Collection added successfully!');
      resetFormData();
      setShowAddModal(false);
    } catch (error) {
      console.error('Error adding collection:', error);
      setSubmissionStatus('Failed to add collection. Please try again.');
    } finally {
      setIsLoading(false);
      setTimeout(() => setSubmissionStatus(null), 3000);
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCollection) return;
    if (!formData.tenantId || !formData.propertyId || !formData.amount || !formData.dueDate) {
      setSubmissionStatus('Please fill in all required fields.');
      setTimeout(() => setSubmissionStatus(null), 3000);
      return;
    }
    setIsLoading(true);
    try {
      await updateCollection(selectedCollection.id, {
        ...formData,
        amount: parseFloat(formData.amount),
        dueDate: new Date(formData.dueDate),
        paidDate: formData.status === 'paid' ? new Date() : undefined,
      });
      setSubmissionStatus('Collection updated successfully!');
      setShowEditModal(false);
      setSelectedCollection(null);
    } catch (error) {
      console.error('Error updating collection:', error);
      setSubmissionStatus('Failed to update collection.');
    } finally {
      setIsLoading(false);
      setTimeout(() => setSubmissionStatus(null), 3000);
    }
  };

  const handleEditCollection = (collection: Collection) => {
    setSelectedCollection(collection);
    setFormData({
      tenantId: collection.tenantId,
      propertyId: collection.propertyId,
      amount: collection.amount.toString(),
      dueDate: collection.dueDate.toISOString().split('T')[0],
      status: collection.status,
      method: collection.method || 'neft',
      notes: collection.notes || '',
    });
    setShowEditModal(true);
  };

  const handleDeleteCollection = (collection: Collection) => {
    setSelectedCollection(collection);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedCollection) return;
    setIsLoading(true);
    try {
      await deleteCollection(selectedCollection.id);
      setSubmissionStatus('Collection deleted successfully!');
      setShowDeleteModal(false);
      setSelectedCollection(null);
      resetFormData();
    } catch (error) {
      console.error('Error deleting collection:', error);
      setSubmissionStatus('Failed to delete collection.');
    } finally {
      setIsLoading(false);
      setTimeout(() => setSubmissionStatus(null), 3000);
    }
  };

  const handleStatusChange = (collectionId: string, status: Collection['status']) => {
    const existing = collections.find((c) => c.id === collectionId);
    if (!existing) return;

    updateCollection(collectionId, {
      tenantId: existing.tenantId,
      propertyId: existing.propertyId,
      agreementId: existing.agreementId,
      amount: existing.amount,
      dueDate: existing.dueDate,
      method: existing.method,
      notes: existing.notes,
      status,
      paidDate: status === 'paid' ? new Date() : undefined,
    });
  };

  const getTenantName = (tenantId: string) => {
    const tenant = tenants.find((t) => t.id === tenantId);
    return tenant?.name || 'Unknown Tenant';
  };

  const getPropertyName = (propertyId: string) => {
    const property = properties.find((p) => p.id === propertyId);
    return property?.name || 'Unknown Property';
  };

  const getStatusIcon = (status: Collection['status']) => {
    switch (status) {
      case 'paid':
        return CheckCircle;
      case 'overdue':
        return AlertTriangle;
      case 'pending':
        return Clock;
      default:
        return Clock;
    }
  };

  const getStatusColor = (status: Collection['status']) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getMethodIcon = (method: Collection['method']) => {
    switch (method) {
      case 'cash':
        return Banknote;
      case 'check':
        return Receipt;
      case 'neft':
        return Wallet;
      case 'rtgs':
        return CreditCard;
      default:
        return DollarSign;
    }
  };

  const totalCollected = filteredCollections
    .filter((c) => c.status === 'paid')
    .reduce((sum, c) => sum + c.amount, 0);
  const totalPending = filteredCollections
    .filter((c) => c.status === 'pending')
    .reduce((sum, c) => sum + c.amount, 0);
  const totalOverdue = filteredCollections
    .filter((c) => c.status === 'overdue')
    .reduce((sum, c) => sum + c.amount, 0);

  // New: Handler for filter changes
  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFilter((prev) => ({ ...prev, [name]: value }));
  };

  // New: Handler to reset filters
  const resetFilters = () => {
    setFilter({
      tenantId: '',
      propertyId: '',
      status: '',
      method: '',
      dueDateStart: '',
      dueDateEnd: '',
    });
  };

  return (
    <div className="space-y-8">
      {submissionStatus && (
        <div
          className={`fixed top-4 right-4 px-4 py-2 rounded-lg shadow-lg z-50 text-white ${
            submissionStatus.includes('successfully') ? 'bg-green-600' : 'bg-red-600'
          }`}
        >
          {submissionStatus}
        </div>
      )}
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Collections</h1>
          <p className="mt-2 text-gray-600">Track rent payments and manage collections</p>
        </div>
        <button
          onClick={() => {
            setShowAddModal(true);
            resetFormData();
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          disabled={isLoading}
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Collection
        </button>
      </div>

     

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-500 rounded-lg p-3">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-500">Total Collected</div>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalCollected)}</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-orange-500 rounded-lg p-3">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-500">Pending</div>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalPending)}</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-red-500 rounded-lg p-3">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-500">Overdue</div>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalOverdue)}</div>
            </div>
          </div>
        </div>
      </div>
       {/* New: Filter Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tenant</label>
            <select
              name="tenantId"
              value={filter.tenantId}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Tenants</option>
              {tenants.map((tenant) => (
                <option key={tenant.id} value={tenant.id}>
                  {tenant.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Property</label>
            <select
              name="propertyId"
              value={filter.propertyId}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Properties</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              name="status"
              value={filter.status}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select
              name="method"
              value={filter.method}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Methods</option>
              <option value="cash">Cash</option>
              <option value="check">Check</option>
              <option value="neft">NEFT</option>
              <option value="rtgs">RTGS</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date Start</label>
            <input
              type="date"
              name="dueDateStart"
              value={filter.dueDateStart}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date End</label>
            <input
              type="date"
              name="dueDateEnd"
              value={filter.dueDateEnd}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="mt-4">
          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Collections Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">All Collections</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCollections.map((collection) => {
                const StatusIcon = getStatusIcon(collection.status);
                const MethodIcon = getMethodIcon(collection.method);
                return (
                  <tr key={collection.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{getTenantName(collection.tenantId)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{getPropertyName(collection.propertyId)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{formatCurrency(collection.amount)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{collection.dueDate.toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(collection.status)}`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {collection.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-900">
                        <MethodIcon className="h-4 w-4 mr-2" />
                        {collection.method || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center justify-between w-full">
                        <div className="text-green-600">
                          {collection.status !== 'paid' ? (
                            <button
                              onClick={() => handleStatusChange(collection.id, 'paid')}
                              className="hover:text-green-900"
                              disabled={isLoading}
                            >
                              Mark Paid
                            </button>
                          ) : (
                            <span>Paid on {collection.paidDate?.toLocaleDateString()}</span>
                          )}
                        </div>
                        {user?.role === 'admin' && (
                          <div className="flex items-center gap-2 ml-4">
                            <button
                              onClick={() => handleEditCollection(collection)}
                              className="text-gray-400 hover:text-blue-600 transition-colors"
                              title="Edit Collection"
                              disabled={isLoading}
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteCollection(collection)}
                              className="text-gray-400 hover:text-red-600 transition-colors"
                              title="Delete Collection"
                              disabled={isLoading}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Collection Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Collection</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tenant <span className="text-red-500">*</span></label>
                <select
                  value={formData.tenantId}
                  onChange={(e) => setFormData({ ...formData, tenantId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                >
                  <option value="">Select a tenant</option>
                  {tenants.map((tenant) => (
                    <option key={tenant.id} value={tenant.id}>
                      {tenant.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Property <span className="text-red-500">*</span></label>
                <select
                  value={formData.propertyId}
                  onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                >
                  <option value="">Select a property</option>
                  {properties.map((property) => (
                    <option key={property.id} value={property.id}>
                      {property.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status <span className="text-red-500">*</span></label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as Collection['status'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method <span className="text-red-500">*</span></label>
                <select
                  value={formData.method}
                  onChange={(e) => setFormData({ ...formData, method: e.target.value as Collection['method'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="neft">NEFT</option>
                  <option value="cash">Cash</option>
                  <option value="check">Check</option>
                  <option value="rtgs">RTGS</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  disabled={isLoading}
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    resetFormData();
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
                      Submitting...
                    </>
                  ) : (
                    'Add Collection'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Collection Modal */}
      {showEditModal && selectedCollection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Edit Collection</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tenant <span className="text-red-500">*</span></label>
                <select
                  value={formData.tenantId}
                  onChange={(e) => setFormData({ ...formData, tenantId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                >
                  <option value="">Select a tenant</option>
                  {tenants.map((tenant) => (
                    <option key={tenant.id} value={tenant.id}>
                      {tenant.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Property <span className="text-red-500">*</span></label>
                <select
                  value={formData.propertyId}
                  onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                >
                  <option value="">Select a property</option>
                  {properties.map((property) => (
                    <option key={property.id} value={property.id}>
                      {property.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status <span className="text-red-500">*</span></label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as Collection['status'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method <span className="text-red-500">*</span></label>
                <select
                  value={formData.method}
                  onChange={(e) => setFormData({ ...formData, method: e.target.value as Collection['method'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="neft">NEFT</option>
                  <option value="cash">Cash</option>
                  <option value="check">Check</option>
                  <option value="rtgs">RTGS</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  disabled={isLoading}
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedCollection(null);
                    resetFormData();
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
                    'Update Collection'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedCollection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Delete Collection</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this collection for <strong>{getTenantName(selectedCollection.tenantId)}</strong>? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedCollection(null);
                  resetFormData();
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
                  'Delete'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collections;
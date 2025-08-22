// import React, { useState } from 'react';
// import {
//   FileText,
//   Plus,
//   Calendar,
//   CheckCircle,
//   AlertTriangle,
//   Clock,
//   DollarSign,
//   Edit,
//   Trash2,
//   CreditCard,
//   Banknote,
//   Wallet,
//   Receipt,
//   Loader2, // Added: Import Loader2 for loading state
// } from 'lucide-react';
// import { useApp, Tax } from '../contexts/AppContext';
// import { useAuth } from '../contexts/AuthContext';
// import { toast } from 'react-toastify';

// // Define initial form data as a constant to avoid duplication and ensure consistency
// const initialFormData = {
//   propertyId: '',
//   type: 'property' as Tax['type'],
//   amount: '',
//   dueDate: '',
//   status: 'pending' as Tax['status'],
//   description: '',
// };

// const Taxes: React.FC = () => {
//   const { taxes, properties, addTax, updateTax, deleteTax } = useApp();
//   const { user } = useAuth();
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedTax, setSelectedTax] = useState<Tax | null>(null);
//   const [formData, setFormData] = useState(initialFormData);
//   // Added: State for loading during async operations
//   const [isLoading, setIsLoading] = useState(false);

//   // Helper function to reset formData to initial values
//   const resetFormData = () => {
//     setFormData(initialFormData);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     // Added: Set loading state
//     setIsLoading(true);
//     try {
//       await addTax({
//         ...formData,
//         amount: parseFloat(formData.amount),
//         dueDate: new Date(formData.dueDate),
//         paidDate: formData.status === 'paid' ? new Date() : undefined,
//       });
//       resetFormData();
//       setShowAddModal(false);
     
//     } catch (error) {
//       toast.error('Failed to add tax');
//     } finally {
//       // Added: Clear loading state
//       setIsLoading(false);
//     }
//   };

//   const handleEditTax = (tax: Tax) => {
//     setSelectedTax(tax);
//     setFormData({
//       propertyId: tax.propertyId,
//       type: tax.type,
//       amount: tax.amount.toString(),
//       dueDate: tax.dueDate.toISOString().split('T')[0],
//       status: tax.status,
//       description: tax.description || '',
//     });
//     setShowEditModal(true);
//   };

//   const handleEditSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!selectedTax) return;
//     // Added: Set loading state
//     setIsLoading(true);
//     try {
//       await updateTax(selectedTax.id, {
//         ...formData,
//         amount: parseFloat(formData.amount),
//         dueDate: new Date(formData.dueDate),
//         paidDate: formData.status === 'paid' ? new Date() : undefined,
//       });
//       setShowEditModal(false);
//       setSelectedTax(null);
//       resetFormData();
     
//     } catch (error) {
//       toast.error('Failed to update tax');
//     } finally {
//       // Added: Clear loading state
//       setIsLoading(false);
//     }
//   };

//   const handleDeleteTax = (tax: Tax) => {
//     setSelectedTax(tax);
//     setShowDeleteModal(true);
//   };

//   const confirmDelete = async () => {
//     if (!selectedTax) return;
//     // Added: Set loading state
//     setIsLoading(true);
//     try {
//       await deleteTax(selectedTax.id);
//       setShowDeleteModal(false);
//       setSelectedTax(null);
     
//     } catch (error) {
      
//     } finally {
//       // Added: Clear loading state
//       setIsLoading(false);
//     }
//   };

//   const handleStatusChange = async (taxId: string, status: Tax['status']) => {
//     // Added: Set loading state
//     setIsLoading(true);
//     try {
//       await updateTax(taxId, {
//         status,
//         paidDate: status === 'paid' ? new Date() : undefined,
//       });
    
//     } catch (error) {
  
//     } finally {
//       // Added: Clear loading state
//       setIsLoading(false);
//     }
//   };

//   const getPropertyName = (propertyId: string) => {
//     const property = properties.find((p) => p.id === propertyId);
//     return property?.name || 'Unknown Property';
//   };

//   const getStatusIcon = (status: Tax['status']) => {
//     switch (status) {
//       case 'paid':
//         return CheckCircle;
//       case 'overdue':
//         return AlertTriangle;
//       case 'pending':
//         return Clock;
//       default:
//         return Clock;
//     }
//   };

//   const getStatusColor = (status: Tax['status']) => {
//     switch (status) {
//       case 'paid':
//         return 'bg-green-100 text-green-800';
//       case 'overdue':
//         return 'bg-red-100 text-red-800';
//       case 'pending':
//         return 'bg-orange-100 text-orange-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const getTypeColor = (type: Tax['type']) => {
//     switch (type) {
//       case 'property':
//         return 'bg-blue-100 text-blue-800';
//       case 'income':
//         return 'bg-green-100 text-green-800';
//       case 'other':
//         return 'bg-gray-100 text-gray-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const getMethodIcon = (method: Tax['paymentMode']) => {
//     switch (method) {
//       case 'cash':
//         return Banknote;
//       case 'check':
//         return Receipt;
//       case 'neft':
//         return Wallet;
//       case 'rtgs':
//         return CreditCard;
//       default:
//         return DollarSign;
//     }
//   };

//   const totalTaxes = taxes.reduce((sum, t) => sum + t.amount, 0);
//   const paidTaxes = taxes
//     .filter((t) => t.status === 'paid')
//     .reduce((sum, t) => sum + t.amount, 0);
//   const pendingTaxes = taxes
//     .filter((t) => t.status === 'pending')
//     .reduce((sum, t) => sum + t.amount, 0);

//   return (
//     <div className="space-y-8">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Tax Management</h1>
//           <p className="mt-2 text-gray-600">Track property taxes and other tax obligations</p>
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
//           Add Tax
//         </button>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <div className="flex items-center">
//             <div className="bg-blue-500 rounded-lg p-3">
//               <DollarSign className="h-6 w-6 text-white" />
//             </div>
//             <div className="ml-4">
//               <div className="text-sm font-medium text-gray-500">Total Taxes</div>
//               <div className="text-2xl font-bold text-gray-900">${totalTaxes.toLocaleString()}</div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <div className="flex items-center">
//             <div className="bg-green-500 rounded-lg p-3">
//               <CheckCircle className="h-6 w-6 text-white" />
//             </div>
//             <div className="ml-4">
//               <div className="text-sm font-medium text-gray-500">Paid</div>
//               <div className="text-2xl font-bold text-gray-900">${paidTaxes.toLocaleString()}</div>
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
//               <div className="text-2xl font-bold text-gray-900">${pendingTaxes.toLocaleString()}</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Taxes Table */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
//         <div className="px-6 py-4 border-b">
//           <h2 className="text-lg font-semibold text-gray-900">All Taxes</h2>
//         </div>
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {taxes.map((tax) => {
//                 const StatusIcon = getStatusIcon(tax.status);
//                 const MethodIcon = getMethodIcon(tax.paymentMode);
//                 return (
//                   <tr key={tax.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm font-medium text-gray-900">{getPropertyName(tax.propertyId)}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getTypeColor(tax.type)}`}>
//                         {tax.type}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">{tax.description}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm font-medium text-gray-900">${tax.amount.toLocaleString()}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">{tax.dueDate.toLocaleDateString()}</div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(tax.status)}`}>
//                         <StatusIcon className="h-3 w-3 mr-1" />
//                         {tax.status}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       <div className="flex items-center justify-between w-full">
//                         <div className="text-green-600">
//                           {tax.status !== 'paid' ? (
//                             <button
//                               onClick={() => handleStatusChange(tax.id, 'paid')}
//                               className="hover:text-green-900"
//                               disabled={isLoading} // Added: Disable button during loading
//                             >
//                               Mark Paid
//                             </button>
//                           ) : (
//                             <span>Paid on {tax.paidDate?.toLocaleDateString()}</span>
//                           )}
//                         </div>
//                         {user?.role === 'admin' && (
//                           <div className="flex items-center gap-2 ml-4">
//                             <button
//                               onClick={() => handleEditTax(tax)}
//                               className="text-gray-400 hover:text-blue-600 transition-colors"
//                               title="Edit Tax"
//                               disabled={isLoading} // Added: Disable button during loading
//                             >
//                               <Edit className="h-4 w-4" />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteTax(tax)}
//                               className="text-gray-400 hover:text-red-600 transition-colors"
//                               title="Delete Tax"
//                               disabled={isLoading} // Added: Disable button during loading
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

//       {/* Add Tax Modal */}
//       {showAddModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Tax</h2>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Property <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   value={formData.propertyId}
//                   onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="">Select a property</option>
//                   {properties.map((property) => (
//                     <option key={property.id} value={property.id}>
//                       {property.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Tax Type <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   value={formData.type}
//                   onChange={(e) => setFormData({ ...formData, type: e.target.value as Tax['type'] })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="property">Property Tax</option>
//                   <option value="income">Income Tax</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//                 <input
//                   type="text"
//                   value={formData.description}
//                   onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   placeholder="e.g., Annual Property Tax"
//                   disabled={isLoading} // Added: Disable input during loading
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Amount <span className="text-red-500">*</span>
//                 </label>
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
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Due Date <span className="text-red-500">*</span>
//                 </label>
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
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Status <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   value={formData.status}
//                   onChange={(e) => setFormData({ ...formData, status: e.target.value as Tax['status'] })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="pending">Pending</option>
//                   <option value="paid">Paid</option>
//                   <option value="overdue">Overdue</option>
//                 </select>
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
//                   {/* Added: Loader for submit button */}
//                   {isLoading ? (
//                     <>
//                       <Loader2 className="h-4 w-4 animate-spin mr-2" />
//                       Adding...
//                     </>
//                   ) : (
//                     'Add Tax'
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Edit Tax Modal */}
//       {showEditModal && selectedTax && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Edit Tax</h2>
//             <form onSubmit={handleEditSubmit} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Property <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   value={formData.propertyId}
//                   onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   required
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="">Select a property</option>
//                   {properties.map((property) => (
//                     <option key={property.id} value={property.id}>
//                       {property.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Tax Type <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   value={formData.type}
//                   onChange={(e) => setFormData({ ...formData, type: e.target.value as Tax['type'] })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="property">Property Tax</option>
//                   <option value="income">Income Tax</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//                 <input
//                   type="text"
//                   value={formData.description}
//                   onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   placeholder="e.g., Annual Property Tax"
//                   disabled={isLoading} // Added: Disable input during loading
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Amount <span className="text-red-500">*</span>
//                 </label>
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
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Due Date <span className="text-red-500">*</span>
//                 </label>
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
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Status <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   value={formData.status}
//                   onChange={(e) => setFormData({ ...formData, status: e.target.value as Tax['status'] })}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                   disabled={isLoading} // Added: Disable input during loading
//                 >
//                   <option value="pending">Pending</option>
//                   <option value="paid">Paid</option>
//                   <option value="overdue">Overdue</option>
//                 </select>
//               </div>
//               <div className="flex space-x-3 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setShowEditModal(false);
//                     setSelectedTax(null);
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
//                   {/* Added: Loader for submit button */}
//                   {isLoading ? (
//                     <>
//                       <Loader2 className="h-4 w-4 animate-spin mr-2" />
//                       Updating...
//                     </>
//                   ) : (
//                     'Update Tax'
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Delete Confirmation Modal */}
//       {showDeleteModal && selectedTax && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl max-w-md w-full p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Delete Tax</h2>
//             <p className="text-gray-600 mb-6">
//               Are you sure you want to delete the <strong>{selectedTax.type}</strong> tax for{' '}
//               <strong>{getPropertyName(selectedTax.propertyId)}</strong>? This action cannot be undone.
//             </p>
//             <div className="flex space-x-3">
//               <button
//                 onClick={() => {
//                   setShowDeleteModal(false);
//                   setSelectedTax(null);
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
//                     'Delete'
//                   )}
//                 </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Taxes;













import React, { useState, useEffect } from 'react';
import {
  FileText,
  Plus,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  DollarSign,
  Edit,
  Trash2,
  CreditCard,
  Banknote,
  Wallet,
  Receipt,
  Loader2,
} from 'lucide-react';
import { useApp, Tax } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

// Define initial form data as a constant to avoid duplication and ensure consistency
const initialFormData = {
  propertyId: '',
  type: 'property' as Tax['type'],
  amount: '',
  dueDate: '',
  status: 'pending' as Tax['status'],
  description: '',
};

const Taxes: React.FC = () => {
  const { taxes, properties, addTax, updateTax, deleteTax, formatCurrency } = useApp();
  const { user } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTax, setSelectedTax] = useState<Tax | null>(null);
  const [formData, setFormData] = useState(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  // New: State for filter inputs
  const [filter, setFilter] = useState({
    propertyId: '',
    type: '' as Tax['type'] | '',
    status: '' as Tax['status'] | '',
    paymentMode: '' as Tax['paymentMode'] | '',
    dueDateStart: '',
    dueDateEnd: '',
  });
  // New: State for filtered taxes
  const [filteredTaxes, setFilteredTaxes] = useState<Tax[]>(taxes);

  // New: Effect to apply filters whenever filter state or taxes change
  useEffect(() => {
    let result = [...taxes];

    // Filter by propertyId
    if (filter.propertyId) {
      result = result.filter((t) => t.propertyId === filter.propertyId);
    }

    // Filter by type
    if (filter.type) {
      result = result.filter((t) => t.type === filter.type);
    }

    // Filter by status
    if (filter.status) {
      result = result.filter((t) => t.status === filter.status);
    }

    // Filter by paymentMode
    if (filter.paymentMode) {
      result = result.filter((t) => t.paymentMode === filter.paymentMode);
    }

    // Filter by due date range
    if (filter.dueDateStart || filter.dueDateEnd) {
      result = result.filter((t) => {
        const dueDate = new Date(t.dueDate).setHours(0, 0, 0, 0);
        const startDate = filter.dueDateStart ? new Date(filter.dueDateStart).setHours(0, 0, 0, 0) : -Infinity;
        const endDate = filter.dueDateEnd ? new Date(filter.dueDateEnd).setHours(23, 59, 59, 999) : Infinity;
        return dueDate >= startDate && dueDate <= endDate;
      });
    }

    setFilteredTaxes(result);
  }, [filter, taxes]);

  // Helper function to reset formData to initial values
  const resetFormData = () => {
    setFormData(initialFormData);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.propertyId || !formData.amount || !formData.dueDate) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setIsLoading(true);
    try {
      await addTax({
        ...formData,
        amount: parseFloat(formData.amount),
        dueDate: new Date(formData.dueDate),
        paidDate: formData.status === 'paid' ? new Date() : undefined,
      });
      resetFormData();
      setShowAddModal(false);
      toast.success('Tax added successfully!');
    } catch (error) {
      toast.error('Failed to add tax');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditTax = (tax: Tax) => {
    setSelectedTax(tax);
    setFormData({
      propertyId: tax.propertyId,
      type: tax.type,
      amount: tax.amount.toString(),
      dueDate: tax.dueDate.toISOString().split('T')[0],
      status: tax.status,
      description: tax.description || '',
    });
    setShowEditModal(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTax || !formData.propertyId || !formData.amount || !formData.dueDate) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setIsLoading(true);
    try {
      await updateTax(selectedTax.id, {
        ...formData,
        amount: parseFloat(formData.amount),
        dueDate: new Date(formData.dueDate),
        paidDate: formData.status === 'paid' ? new Date() : undefined,
      });
      setShowEditModal(false);
      setSelectedTax(null);
      resetFormData();

    } catch (error) {
    
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteTax = (tax: Tax) => {
    setSelectedTax(tax);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedTax) return;
    setIsLoading(true);
    try {
      await deleteTax(selectedTax.id);
      setShowDeleteModal(false);
      setSelectedTax(null);
      
    } catch (error) {
   
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (taxId: string, status: Tax['status']) => {
    setIsLoading(true);
    try {
      await updateTax(taxId, {
        status,
        paidDate: status === 'paid' ? new Date() : undefined,
      });
    
    } catch (error) {
    
    } finally {
      setIsLoading(false);
    }
  };

  const getPropertyName = (propertyId: string) => {
    const property = properties.find((p) => p.id === propertyId);
    return property?.name || 'Unknown Property';
  };

  const getStatusIcon = (status: Tax['status']) => {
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

  const getStatusColor = (status: Tax['status']) => {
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

  const getTypeColor = (type: Tax['type']) => {
    switch (type) {
      case 'property':
        return 'bg-blue-100 text-blue-800';
      case 'income':
        return 'bg-green-100 text-green-800';
      case 'other':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getMethodIcon = (method: Tax['paymentMode']) => {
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

  const totalTaxes = filteredTaxes.reduce((sum, t) => sum + t.amount, 0);
  const paidTaxes = filteredTaxes
    .filter((t) => t.status === 'paid')
    .reduce((sum, t) => sum + t.amount, 0);
  const pendingTaxes = filteredTaxes
    .filter((t) => t.status === 'pending')
    .reduce((sum, t) => sum + t.amount, 0);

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
      propertyId: '',
      type: '',
      status: '',
      paymentMode: '',
      dueDateStart: '',
      dueDateEnd: '',
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tax Management</h1>
          <p className="mt-2 text-gray-600">Track property taxes and other tax obligations</p>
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
          Add Tax
        </button>
      </div>

     

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-500 rounded-lg p-3">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-500">Total Taxes</div>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalTaxes)}</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-500 rounded-lg p-3">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-500">Paid</div>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(paidTaxes)}</div>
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
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(pendingTaxes)}</div>
            </div>
          </div>
        </div>
      </div>
 {/* New: Filter Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter Taxes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Tax Type</label>
            <select
              name="type"
              value={filter.type}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Types</option>
              <option value="property">Property Tax</option>
              <option value="income">Income Tax</option>
              <option value="other">Other</option>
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
      {/* Taxes Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">All Taxes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTaxes.map((tax) => {
                const StatusIcon = getStatusIcon(tax.status);
                const MethodIcon = getMethodIcon(tax.paymentMode);
                return (
                  <tr key={tax.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{getPropertyName(tax.propertyId)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getTypeColor(tax.type)}`}>
                        {tax.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{tax.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{formatCurrency(tax.amount)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{tax.dueDate.toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(tax.status)}`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {tax.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center justify-between w-full">
                        <div className="text-green-600">
                          {tax.status !== 'paid' ? (
                            <button
                              onClick={() => handleStatusChange(tax.id, 'paid')}
                              className="hover:text-green-900"
                              disabled={isLoading}
                            >
                              Mark Paid
                            </button>
                          ) : (
                            <span>Paid on {tax.paidDate?.toLocaleDateString()}</span>
                          )}
                        </div>
                        {user?.role === 'admin' && (
                          <div className="flex items-center gap-2 ml-4">
                            <button
                              onClick={() => handleEditTax(tax)}
                              className="text-gray-400 hover:text-blue-600 transition-colors"
                              title="Edit Tax"
                              disabled={isLoading}
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteTax(tax)}
                              className="text-gray-400 hover:text-red-600 transition-colors"
                              title="Delete Tax"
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

      {/* Add Tax Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Tax</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Property <span className="text-red-500">*</span>
                </label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tax Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Tax['type'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="property">Property Tax</option>
                  <option value="income">Income Tax</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Annual Property Tax"
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Amount <span className="text-red-500">*</span>
                </label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Due Date <span className="text-red-500">*</span>
                </label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as Tax['status'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="overdue">Overdue</option>
                </select>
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
                      Adding...
                    </>
                  ) : (
                    'Add Tax'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Tax Modal */}
      {showEditModal && selectedTax && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Edit Tax</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Property <span className="text-red-500">*</span>
                </label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tax Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Tax['type'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="property">Property Tax</option>
                  <option value="income">Income Tax</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Annual Property Tax"
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Amount <span className="text-red-500">*</span>
                </label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Due Date <span className="text-red-500">*</span>
                </label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as Tax['status'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedTax(null);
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
                    'Update Tax'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedTax && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Delete Tax</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete the <strong>{selectedTax.type}</strong> tax for{' '}
              <strong>{getPropertyName(selectedTax.propertyId)}</strong>? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedTax(null);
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

export default Taxes;
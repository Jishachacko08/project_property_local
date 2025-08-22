import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  DollarSign,
  Edit,
  Trash2,
  Eye,
  Grid3X3,
  List,
  Search,
  Filter,
  CheckCircle,
  X
} from 'lucide-react';
import { useApp, Tenant } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import AddTenant from './AddTenant';
import ViewTenant from './ViewTenant';
import EditTenant from './EditTenant';

const Tenants: React.FC = () => {
  const { tenants, properties, units, deleteTenant, updateCollection } = useApp();
  const { user } = useAuth();
  const [showAddTenant, setShowAddTenant] = useState(false);
  const [viewingTenant, setViewingTenant] = useState<Tenant | null>(null);
  const [editingTenant, setEditingTenant] = useState<Tenant | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProperty, setSelectedProperty] = useState<string>('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [tenantToDelete, setTenantToDelete] = useState<Tenant | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; name: string } | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<any>(null);
  const [paymentData, setPaymentData] = useState({
    amount: '',
    method: 'transfer' as 'cash' | 'check' | 'transfer' | 'card',
    notes: ''
  });

  const getPropertyName = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    return property?.name || 'Unknown Property';
  };

  const getUnitNumber = (unitId?: string) => {
    if (!unitId) return '';
    const unit = units.find(u => u.id === unitId);
    return unit ? ` - Unit ${unit.unitNumber}` : '';
  };

  const getStatusColor = (status: Tenant['status']) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const filteredTenants = tenants.filter(tenant => {
    const matchesSearch = tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      getPropertyName(tenant.propertyId).toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesProperty = !selectedProperty || tenant.propertyId === selectedProperty;
    
    return matchesSearch && matchesProperty;
  });

  const handleViewTenant = (tenant: Tenant) => {
    setViewingTenant(tenant);
  };

  const handleEditTenant = (tenant: Tenant) => {
    setEditingTenant(tenant);
  };

  const handleDeleteTenant = (tenant: Tenant) => {
    setTenantToDelete(tenant);
    setShowDeleteModal(true);
  };

  const handlePhotoClick = (tenant: Tenant) => {
    setSelectedPhoto({ src: tenant.avatar || '', name: tenant.name });
    setShowPhotoModal(true);
  };

  const handleReceivePayment = (collectionId: string) => {
    // Find the collection and set up payment modal
    // This would be implemented with the collection data
    setSelectedCollection({ id: collectionId });
    setPaymentData({ amount: '', method: 'transfer', notes: '' });
    setShowPaymentModal(true);
  };

  const handleSendReminder = (collectionId: string) => {
    // In a real app, this would send an actual reminder
    showToastMessage('Reminder sent successfully!');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCollection) {
      updateCollection(selectedCollection.id, {
        status: 'paid',
        paidDate: new Date(),
        method: paymentData.method,
        notes: paymentData.notes
      });
      setShowPaymentModal(false);
      setSelectedCollection(null);
      setPaymentData({ amount: '', method: 'transfer', notes: '' });
      showToastMessage('Payment received successfully!');
    }
  };

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const confirmDelete = () => {
    if (tenantToDelete) {
      deleteTenant(tenantToDelete.id);
      showToastMessage(`${tenantToDelete.name} has been successfully deleted.`);
      setShowDeleteModal(false);
      setTenantToDelete(null);
    }
  };

  const handleBackToList = () => {
    setViewingTenant(null);
    setEditingTenant(null);
  };

  const handleEditFromView = () => {
    if (viewingTenant) {
      setEditingTenant(viewingTenant);
      setViewingTenant(null);
    }
  };

  const handleBackToView = () => {
    if (editingTenant) {
      setViewingTenant(editingTenant);
      setEditingTenant(null);
    }
  };

  const handleEditSuccess = () => {
    if (editingTenant) {
      // Refresh the viewing tenant data
      const updatedTenant = tenants.find(t => t.id === editingTenant.id);
      if (updatedTenant) {
        setViewingTenant(updatedTenant);
      }
    }
    setEditingTenant(null);
  };

  // Show different views based on state
  if (showAddTenant) {
    return (
      <AddTenant
        onBack={() => setShowAddTenant(false)}
        onSuccess={() => setShowAddTenant(false)}
      />
    );
  }

  if (editingTenant) {
    return (
      <EditTenant
        tenant={editingTenant}
        onBack={viewingTenant ? handleBackToView : handleBackToList}
        onSuccess={handleEditSuccess}
      />
    );
  }

  if (viewingTenant) {
    return (
      <ViewTenant
        tenant={viewingTenant}
        onBack={handleBackToList}
        onEdit={handleEditFromView}
        onReceivePayment={handleReceivePayment}
        onSendReminder={handleSendReminder}
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg flex items-center animate-slide-in">
          <CheckCircle className="h-5 w-5 mr-3" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tenants</h1>
          <p className="mt-2 text-gray-600">Manage your tenants and lease information</p>
        </div>
        {user?.role === 'admin' && (
          <button
            onClick={() => setShowAddTenant(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Tenant
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search tenants..."
            />
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-4 w-4 text-gray-400" />
            </div>
            <select
              value={selectedProperty}
              onChange={(e) => setSelectedProperty(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="">All Properties</option>
              {properties.map(property => (
                <option key={property.id} value={property.id}>{property.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'grid'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Grid3X3 className="h-4 w-4 mr-2" />
            Grid
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'list'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <List className="h-4 w-4 mr-2" />
            List
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTenants.map((tenant) => (
            <div 
              key={tenant.id} 
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handleViewTenant(tenant)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <img
                    // src={tenant.avatar}
                    src={`http://127.0.0.1:8000/storage/${tenant.avatar || 'tenants/tenant.jpeg'}`}
                    alt={tenant.name}
                    className="h-12 w-12 rounded-full object-cover mr-3 cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePhotoClick(tenant);
                    }}
                  />
                 
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{tenant.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(tenant.status)}`}>
                      {tenant.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Mail className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="text-sm truncate">{tenant.email}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="text-sm">{tenant.phone}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="text-sm truncate">
                    {getPropertyName(tenant.propertyId)}{getUnitNumber(tenant.unitId)}
                  </span>
                </div>
                <div className="flex items-center text-gray-600">
                  <DollarSign className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="text-sm font-semibold">${tenant.rentAmount.toLocaleString()}/mo</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="text-sm">
                    {tenant.moveInDate.toLocaleDateString()} - {tenant.leaseEndDate.toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t" onClick={(e) => e.stopPropagation()}>
                <button 
                  onClick={() => handleViewTenant(tenant)}
                  className="text-gray-400 hover:text-blue-600 transition-colors"
                  title="View Details"
                >
                  <Eye className="h-4 w-4" />
                </button>
                {user?.role === 'admin' && (
                  <>
                    <button 
                      onClick={() => handleEditTenant(tenant)}
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Edit Tenant"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteTenant(tenant)}
                      className="text-gray-400 hover:text-red-600 transition-colors" 
                      title="Delete Tenant"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rent</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lease Period</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTenants.map((tenant) => (
                  <tr 
                    key={tenant.id} 
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleViewTenant(tenant)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={tenant.avatar}
                          alt={tenant.name}
                          className="h-10 w-10 rounded-full object-cover mr-3 cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePhotoClick(tenant);
                          }}
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{tenant.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{tenant.email}</div>
                      <div className="text-sm text-gray-500">{tenant.phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {getPropertyName(tenant.propertyId)}{getUnitNumber(tenant.unitId)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">${tenant.rentAmount.toLocaleString()}/mo</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {tenant.moveInDate.toLocaleDateString()} - {tenant.leaseEndDate.toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(tenant.status)}`}>
                        {tenant.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handleViewTenant(tenant)}
                          className="text-gray-400 hover:text-blue-600 transition-colors"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        {user?.role === 'admin' && (
                          <>
                            <button 
                              onClick={() => handleEditTenant(tenant)}
                              className="text-gray-400 hover:text-blue-600 transition-colors"
                              title="Edit Tenant"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteTenant(tenant)}
                              className="text-gray-400 hover:text-red-600 transition-colors" 
                              title="Delete Tenant"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredTenants.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm || selectedProperty ? 'No tenants found' : 'No tenants yet'}
          </h3>
          <p className="text-gray-600 mb-4">
            {searchTerm || selectedProperty
              ? 'Try adjusting your search terms or filters to find what you\'re looking for.'
              : 'Get started by adding your first tenant to the system.'
            }
          </p>
          {!searchTerm && !selectedProperty && user?.role === 'admin' && (
            <button
              onClick={() => setShowAddTenant(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add First Tenant
            </button>
          )}
        </div>
      )}

      {/* Photo Modal */}
      {showPhotoModal && selectedPhoto && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setShowPhotoModal(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.name}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded-lg">
              <div className="font-medium">{selectedPhoto.name}</div>
              <div className="text-sm opacity-75">Tenant Photo</div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && selectedCollection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Receive Payment</h2>
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                <input
                  type="number"
                  value={paymentData.amount}
                  onChange={(e) => setPaymentData({...paymentData, amount: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                <select
                  value={paymentData.method}
                  onChange={(e) => setPaymentData({...paymentData, method: e.target.value as any})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="transfer">Bank Transfer</option>
                  <option value="cash">Cash</option>
                  <option value="check">Check</option>
                  <option value="card">Credit Card</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                <textarea
                  value={paymentData.notes}
                  onChange={(e) => setPaymentData({...paymentData, notes: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Receive Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && tenantToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Delete Tenant</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete <strong>{tenantToDelete.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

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

export default Tenants;
import React, { useState } from 'react';
import { 
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  DollarSign,
  Calendar,
  Edit,
  Home,
  Clock,
  X,
  CreditCard,
  Send
} from 'lucide-react';
import { useApp, Tenant } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import TenantDueCard from './TenantDueCard';
import axios from 'axios';
import { toast } from 'react-toastify';

interface ViewTenantProps {
  tenant: Tenant;
  onBack: () => void;
  onEdit: () => void;
  onReceivePayment?: (collectionId: string) => void;
  onSendReminder?: (collectionId: string) => void;
}

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
});

const ViewTenant: React.FC<ViewTenantProps> = ({ 
  tenant, 
  onBack, 
  onEdit, 
  onReceivePayment, 
  onSendReminder 
}) => {
  const { properties, collections, updateCollection } = useApp();
  const { user } = useAuth();
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<any>(null);
  const [paymentData, setPaymentData] = useState({
    amount: '',
    method: 'neft' as 'cash' | 'check' | 'neft' | 'rtgs',
    notes: ''
  });

  const getPropertyName = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    return property?.name || 'Unknown Property';
  };

  const getPropertyAddress = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    return property?.address || 'Unknown Address';
  };

  const getStatusColor = (status: Tenant['status']) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const tenantCollections = collections.filter(c => c.tenantId === tenant.id);
  const totalPaid = tenantCollections.filter(c => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0);
  const totalPending = tenantCollections.filter(c => c.status === 'pending').reduce((sum, c) => sum + c.amount, 0);
  const totalOverdue = tenantCollections.filter(c => c.status === 'overdue').reduce((sum, c) => sum + c.amount, 0);

  const leaseDuration = Math.ceil((tenant.leaseEndDate.getTime() - tenant.moveInDate.getTime()) / (1000 * 3600 * 24 * 30));
  const remainingDays = Math.ceil((tenant.leaseEndDate.getTime() - new Date().getTime()) / (1000 * 3600 * 24));

  // Handle Send Reminder
  const handleSendReminder = async (collectionId: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication token not found');
        return;
      }
      await api.post(`/send-reminder/${tenant.id}`, {
        collection_id: collectionId,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success('Reminder email sent successfully');
      if (onSendReminder) onSendReminder(collectionId);
    } catch (error) {
      console.error('Failed to send reminder:', error);
      toast.error('Failed to send reminder');
    }
  };

  // Handle Receive Payment
  const handleReceivePayment = (collection: any) => {
    setSelectedCollection(collection);
    setPaymentData({
      amount: collection.amount.toString(),
      method: 'neft',
      notes: ''
    });
    setShowPaymentModal(true);
  };

  // Handle Payment Submission
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCollection) {
      updateCollection(selectedCollection.id, {
        tenantId: selectedCollection.tenantId,
        propertyId: selectedCollection.propertyId,
        amount: parseFloat(paymentData.amount) || selectedCollection.amount,
        dueDate: selectedCollection.dueDate,
        status: 'paid',
        paidDate: new Date(),
        method: paymentData.method,
        notes: paymentData.notes
      });
      setShowPaymentModal(false);
      setSelectedCollection(null);
      setPaymentData({ amount: '', method: 'neft', notes: '' });
      if (onReceivePayment) onReceivePayment(selectedCollection.id);
      toast.success('Payment recorded successfully');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Tenants
          </button>
          <div className="h-6 w-px bg-gray-300"></div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tenant Details</h1>
            <p className="mt-2 text-gray-600">View tenant information and lease details</p>
          </div>
        </div>
        {user?.role === 'admin' && (
          <button
            onClick={onEdit}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Edit className="h-5 w-5 mr-2" />
            Edit Tenant
          </button>
        )}
      </div>

      {/* Payment Status Card */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Payment Status</h2>
        <TenantDueCard
          tenant={tenant}
          onReceivePayment={handleReceivePayment}
          onSendReminder={handleSendReminder}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <User className="h-6 w-6 mr-2" />
                Personal Information
              </h2>
              <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(tenant.status)}`}>
                {tenant.status}
              </span>
            </div>
            
            <div className="flex items-center mb-6">
              <img
                src={tenant.avatar}
                alt={tenant.name}
                className="h-20 w-20 rounded-full object-cover mr-6 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => setShowPhotoModal(true)}
              />
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{tenant.name}</h3>
                <p className="text-gray-600">Tenant</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center">
                <div className="bg-blue-100 rounded-lg p-2 mr-4">
                  <Mail className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <div className="font-medium text-gray-900">{tenant.email}</div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-green-100 rounded-lg p-2 mr-4">
                  <Phone className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Phone</div>
                  <div className="font-medium text-gray-900">{tenant.phone}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Property Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Home className="h-6 w-6 mr-2" />
              Property Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center">
                <div className="bg-purple-100 rounded-lg p-2 mr-4">
                  <MapPin className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Property</div>
                  <div className="font-medium text-gray-900">{getPropertyName(tenant.propertyId)}</div>
                  <div className="text-sm text-gray-600">{getPropertyAddress(tenant.propertyId)}</div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-green-100 rounded-lg p-2 mr-4">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Monthly Rent</div>
                  <div className="font-medium text-gray-900">${tenant.rentAmount.toLocaleString()}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Lease Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Calendar className="h-6 w-6 mr-2" />
              Lease Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center">
                <div className="bg-blue-100 rounded-lg p-2 mr-4">
                  <Calendar className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Move-in Date</div>
                  <div className="font-medium text-gray-900">{tenant.moveInDate.toLocaleDateString()}</div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-orange-100 rounded-lg p-2 mr-4">
                  <Calendar className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Lease End Date</div>
                  <div className="font-medium text-gray-900">{tenant.leaseEndDate.toLocaleDateString()}</div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="bg-indigo-100 rounded-lg p-2 mr-4">
                  <Clock className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Lease Duration</div>
                  <div className="font-medium text-gray-900">{leaseDuration} months</div>
                </div>
              </div>
              <div className="flex items-center">
                <div className={`${remainingDays > 30 ? 'bg-green-100' : remainingDays > 0 ? 'bg-yellow-100' : 'bg-red-100'} rounded-lg p-2 mr-4`}>
                  <Clock className={`h-5 w-5 ${remainingDays > 30 ? 'text-green-600' : remainingDays > 0 ? 'text-yellow-600' : 'text-red-600'}`} />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Days Remaining</div>
                  <div className={`font-medium ${remainingDays > 30 ? 'text-green-900' : remainingDays > 0 ? 'text-yellow-900' : 'text-red-900'}`}>
                    {remainingDays > 0 ? `${remainingDays} days` : 'Expired'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Payment Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Total Paid</span>
                </div>
                <div className="text-sm font-medium text-gray-900">${totalPaid.toLocaleString()}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Pending</span>
                </div>
                <div className="text-sm font-medium text-gray-900">${totalPending.toLocaleString()}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Overdue</span>
                </div>
                <div className="text-sm font-medium text-gray-900">${totalOverdue.toLocaleString()}</div>
              </div>
            </div>
          </div>

          {/* Recent Payments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Payments</h3>
            <div className="space-y-3">
              {tenantCollections.slice(-3).reverse().map((collection) => (
                <div key={collection.id} className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      ${collection.amount.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">
                      Due: {collection.dueDate.toLocaleDateString()}
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    collection.status === 'paid' ? 'bg-green-100 text-green-800' :
                    collection.status === 'overdue' ? 'bg-red-100 text-red-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {collection.status}
                  </span>
                </div>
              ))}
              {tenantCollections.length === 0 && (
                <p className="text-sm text-gray-500">No payment records found</p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button 
                onClick={() => tenantCollections.filter(c => c.status === 'pending' || c.status === 'overdue').forEach(c => handleSendReminder(c.id))}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Send Payment Reminder
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                View Payment History
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                Generate Lease Document
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                Contact Tenant
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Modal */}
      {showPhotoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setShowPhotoModal(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="h-8 w-8" />
            </button>
            <img
             src={`http://127.0.0.1:8000/storage/${tenant.avatar || 'tenants/tenant.jpeg'}`}
              alt={tenant.name}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-4 py-2 rounded-lg">
              <div className="font-medium">{tenant.name}</div>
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
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">Tenant: {tenant.name}</div>
              <div className="text-sm text-gray-600">Property: {getPropertyName(selectedCollection.propertyId)}</div>
              <div className="text-sm text-gray-600">Due: {selectedCollection.dueDate.toLocaleDateString()}</div>
            </div>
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
                  <option value="neft">NEFT</option>
                  <option value="cash">Cash</option>
                  <option value="check">Check</option>
                  <option value="rtgs">RTGS</option>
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
    </div>
  );
};

export default ViewTenant;
import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Building,
  MapPin,
  DollarSign,
  Calendar,
  Edit,
  Home,
  Building2,
  Store,
  Users,
  Grid3X3,
  Plus,
  Wrench,
  X,
  Save,
  Mail,
  Phone,
  User
} from 'lucide-react';
import { useApp, Property, Tenant } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import PropertyPaymentHistory from './PropertyPaymentHistory';
import PropertyUnits from './PropertyUnits';

interface ViewPropertyProps {
  property: Property;
  onBack: () => void;
  onEdit: () => void;
}

const ViewProperty: React.FC<ViewPropertyProps> = ({ property, onBack, onEdit }) => {
  const { tenants, collections, units, addTenant, getUnitsByProperty, currency, formatCurrency } = useApp();
  const { user } = useAuth();
  const [showPaymentHistory, setShowPaymentHistory] = useState(false);
  const [showUnits, setShowUnits] = useState(false);
  const [showAddTenantModal, setShowAddTenantModal] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [tenantForm, setTenantForm] = useState({
    name: '',
    email: '',
    phone: '',
    unitId: '',
    rentAmount: '',
    moveInDate: '',
    leaseEndDate: '',
    status: 'active' as Tenant['status']
  });
  const [maintenanceForm, setMaintenanceForm] = useState({
    type: 'routine' as 'routine' | 'repair' | 'emergency',
    priority: 'medium' as 'low' | 'medium' | 'high',
    description: '',
    scheduledDate: '',
    estimatedCost: '',
    contractor: '',
    notes: ''
  });

  // Fetch units for the property on mount to ensure up-to-date data
  useEffect(() => {
    const fetchPropertyUnits = async () => {
      try {
        await getUnitsByProperty(property.id);
      } catch (error) {
        toast.error('Failed to fetch units for property');
      }
    };
    fetchPropertyUnits();
  }, [property.id, getUnitsByProperty]);

  const getTypeIcon = (type: Property['type']) => {
    switch (type) {
      case 'apartment': return Home;
      case 'house': return Building2;
      case 'commercial': return Store;
      default: return Building;
    }
  };

  const getStatusColor = (status: Property['status']) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'occupied': return 'bg-blue-100 text-blue-800';
      case 'maintenance': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const propertyTenants = tenants.filter(t => t.propertyId === property.id);
  const propertyCollections = collections.filter(c => c.propertyId === property.id);
  const propertyUnits = units.filter(u => u.propertyId === property.id);
  const totalCollected = propertyCollections.filter(c => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0);
  const totalPending = propertyCollections.filter(c => c.status === 'pending').reduce((sum, c) => sum + c.amount, 0);
  const totalOverdue = propertyCollections.filter(c => c.status === 'overdue').reduce((sum, c) => sum + c.amount, 0);
  const availableUnits = propertyUnits.filter(u => u.status === 'available');

  const TypeIcon = getTypeIcon(property.type);
  const [hasUnits, setHasUnits] = useState(false);
  useEffect(() => {
    setHasUnits(propertyUnits.length > 0);
  }, [propertyUnits]);


  const handleAddTenant = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Basic client-side validation
      if (!tenantForm.name || !tenantForm.email || !tenantForm.phone || !tenantForm.rentAmount || !tenantForm.moveInDate || !tenantForm.leaseEndDate) {
        toast.error('Please fill in all required fields');
        return;
      }

      const rentAmount = parseFloat(tenantForm.rentAmount);
      if (isNaN(rentAmount) || rentAmount <= 0) {
        toast.error('Please enter a valid rent amount');
        return;
      }

      const moveInDate = new Date(tenantForm.moveInDate);
      const leaseEndDate = new Date(tenantForm.leaseEndDate);
      if (moveInDate >= leaseEndDate) {
        toast.error('Lease end date must be after move-in date');
        return;
      }

      await addTenant({
        ...tenantForm,
        propertyId: property.id,
        unitId: tenantForm.unitId || null,
        rentAmount: rentAmount,
        moveInDate: moveInDate,
        leaseEndDate: leaseEndDate,
        avatar: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
      });

      // Reset form
      setTenantForm({
        name: '',
        email: '',
        phone: '',
        unitId: '',
        rentAmount: '',
        moveInDate: '',
        leaseEndDate: '',
        status: 'active'
      });
      setShowAddTenantModal(false);


    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to create tenant';
      if (errorMessage.includes('Invalid unit')) {
        toast.error('The selected unit is invalid or does not belong to this property.');
      } else if (errorMessage.includes('email')) {
        toast.error('The email address is already in use.');
      } else if (errorMessage.includes('phone')) {
        toast.error('Please enter a valid phone number.');
      } else {
        toast.error(errorMessage);
      }
    }
  };

  const handleScheduleMaintenance = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic client-side validation
    if (!maintenanceForm.description || !maintenanceForm.scheduledDate) {
      toast.error('Please fill in all required maintenance fields');
      return;
    }

    // Placeholder for maintenance API call
    toast.success(`Maintenance scheduled successfully!\n\nType: ${maintenanceForm.type}\nPriority: ${maintenanceForm.priority}\nScheduled: ${new Date(maintenanceForm.scheduledDate).toLocaleDateString()}\nDescription: ${maintenanceForm.description}`);

    // Reset form
    setMaintenanceForm({
      type: 'routine',
      priority: 'medium',
      description: '',
      scheduledDate: '',
      estimatedCost: '',
      contractor: '',
      notes: ''
    });
    setShowMaintenanceModal(false);
  };

  if (showPaymentHistory) {
    return (
      <PropertyPaymentHistory
        property={property}
        onBack={() => setShowPaymentHistory(false)}
      />
    );
  }

  if (showUnits) {
    return (
      <PropertyUnits
        property={property}
        onBack={() => setShowUnits(false)}
      />
    );
  }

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
            Back to Properties
          </button>
          <div className="h-6 w-px bg-gray-300"></div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Property Details</h1>
            <p className="mt-2 text-gray-600">View property information and tenant details</p>
          </div>
        </div>
        {user?.role === 'admin' && (
          <button
            onClick={onEdit}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Edit className="h-5 w-5 mr-2" />
            Edit Property
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Property Image and Basic Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="aspect-w-16 aspect-h-9">
              <img
                src={`http://127.0.0.1:8000/storage/${property.image}`}
                alt={property.name}
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{property.name}</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(property.status)}`}>
                  {property.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center">
                  <div className="bg-blue-100 rounded-lg p-2 mr-4">
                    <MapPin className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Address</div>
                    <div className="font-medium text-gray-900">{property.address}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-purple-100 rounded-lg p-2 mr-4">
                    <TypeIcon className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Property Type</div>
                    <div className="font-medium text-gray-900 capitalize">{property.type}</div>
                  </div>
                </div>
                {/* <div className="flex items-center">
                  <div className="bg-green-100 rounded-lg p-2 mr-4">
                    <DollarSign className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Base Rent</div>
                    <div className="font-medium text-gray-900">{currency.symbol}{property.rent.toLocaleString()}</div>
                  </div>
                </div> */}

                <div className="flex items-center">
                  <div className="bg-green-100 rounded-lg p-2 mr-4">
                    <DollarSign className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Total Rent {hasUnits ? '(Sum of Units)' : ''}</div>
                    <div className="font-medium text-gray-900">
                      {formatCurrency(
                        hasUnits
                          ? propertyUnits.reduce((sum, unit) => sum + unit.rent, 0)
                          : property.rent
                      )}/mo
                    </div>
                  </div>
                </div>
                {/* <div className="flex items-center">
                  <div className="bg-green-100 rounded-lg p-2 mr-4">
                    <DollarSign className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Total Rent {hasUnits ? '(Sum of Units)' : ''}</div>
                    <div className="font-medium text-gray-900">{formatCurrency(property.rent)}/mo</div>
                  </div>
                </div> */}
                <div className="flex items-center">
                  <div className="bg-indigo-100 rounded-lg p-2 mr-4">
                    <Calendar className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Added</div>
                    <div className="font-medium text-gray-900">{property.createdAt.toLocaleDateString()}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Property Units */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <Grid3X3 className="h-6 w-6 mr-2" />
                Property Units
              </h3>
              <button
                onClick={() => setShowUnits(true)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                View All Units →
              </button>
            </div>

            {propertyUnits.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {propertyUnits.slice(0, 4).map((unit) => (
                  <div key={unit.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-gray-900">Unit {unit.unitNumber}</div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${unit.status === 'available' ? 'bg-green-100 text-green-800' :
                        unit.status === 'occupied' ? 'bg-blue-100 text-blue-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                        {unit.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 capitalize">{unit.type}</div>
                    <div className="text-sm font-medium text-green-600">${unit.rent.toLocaleString()}/mo</div>
                    <div className="text-xs text-gray-500">{unit.size} sq ft</div>
                  </div>
                ))}
                {propertyUnits.length > 4 && (
                  <div className="p-4 bg-blue-50 rounded-lg flex items-center justify-center">
                    <button
                      onClick={() => setShowUnits(true)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      +{propertyUnits.length - 4} more units
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <Grid3X3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Units Added</h4>
                <p className="text-gray-600 mb-4">Add units to better organize this property.</p>
                <button
                  onClick={() => setShowUnits(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Units
                </button>
              </div>
            )}
          </div>

          {/* Current Tenants */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Users className="h-6 w-6 mr-2" />
              Current Tenants
            </h3>

            {propertyTenants.length > 0 ? (
              <div className="space-y-4">
                {propertyTenants.map((tenant) => {
                  const unit = units.find(u => u.id === tenant.unitId);
                  return (
                    <div key={tenant.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <img
                          src={tenant.avatar}
                          alt={tenant.name}
                          className="h-12 w-12 rounded-full object-cover mr-4"
                        />
                        <div>
                          <div className="font-medium text-gray-900">{tenant.name}</div>
                          <div className="text-sm text-gray-600">{tenant.email}</div>
                          <div className="text-sm text-gray-600">{tenant.phone}</div>
                          {unit && (
                            <div className="text-sm text-blue-600">Unit {unit.unitNumber}</div>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-gray-900">{currency.symbol}{tenant.rentAmount.toLocaleString()}/mo</div>
                        <div className="text-sm text-gray-600">
                          Lease: {tenant.moveInDate.toLocaleDateString()} - {tenant.leaseEndDate.toLocaleDateString()}
                        </div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${tenant.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                          {tenant.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Current Tenants</h4>
                <p className="text-gray-600">This property is currently vacant.</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Revenue Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Total Collected</span>
                </div>
                <div className="text-sm font-medium text-gray-900">${totalCollected.toLocaleString()}</div>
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
              {propertyCollections.slice(-3).reverse().map((collection) => {
                const tenant = tenants.find(t => t.id === collection.tenantId);
                return (
                  <div key={collection.id} className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {tenant?.name || 'Unknown Tenant'}
                      </div>
                      <div className="text-xs text-gray-500">
                        Due: {collection.dueDate.toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        ${collection.amount.toLocaleString()}
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${collection.status === 'paid' ? 'bg-green-100 text-green-800' :
                        collection.status === 'overdue' ? 'bg-red-100 text-red-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                        {collection.status}
                      </span>
                    </div>
                  </div>
                );
              })}
              {propertyCollections.length === 0 && (
                <p className="text-sm text-gray-500">No payment records found</p>
              )}
            </div>
          </div>

          {/* Property Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Stats</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Units</span>
                <span className="text-sm font-medium text-gray-900">{propertyUnits.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Occupancy Rate</span>
                <span className="text-sm font-medium text-gray-900">
                  {propertyUnits.length > 0 ?
                    `${Math.round((propertyUnits.filter(u => u.status === 'occupied').length / propertyUnits.length) * 100)}%` :
                    '0%'
                  }
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Active Tenants</span>
                <span className="text-sm font-medium text-gray-900">{propertyTenants.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Payments</span>
                <span className="text-sm font-medium text-gray-900">{propertyCollections.length}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => setShowUnits(true)}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Manage Units
              </button>
              <button
                onClick={() => setShowAddTenantModal(true)}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Add New Tenant
              </button>
              <button
                onClick={() => setShowMaintenanceModal(true)}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                Schedule Maintenance
              </button>
              <button
                onClick={() => setShowPaymentHistory(true)}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                View Payment History
              </button>
              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Tenant Modal */}
      {showAddTenantModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <Plus className="h-6 w-6 mr-2 text-blue-600" />
                Add New Tenant to {property.name}
              </h2>
              <button
                onClick={() => setShowAddTenantModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleAddTenant} className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={tenantForm.name}
                      onChange={(e) => setTenantForm({ ...tenantForm, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        type="email"
                        value={tenantForm.email}
                        onChange={(e) => setTenantForm({ ...tenantForm, email: e.target.value })}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter email address"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        value={tenantForm.phone}
                        onChange={(e) => setTenantForm({ ...tenantForm, phone: e.target.value })}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="(555) 123-4567"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={tenantForm.status}
                      onChange={(e) => setTenantForm({ ...tenantForm, status: e.target.value as Tenant['status'] })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Unit and Lease Information */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 mr-2" />
                  Unit & Lease Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                    <select
                      value={tenantForm.unitId}
                      onChange={(e) => {
                        const selectedUnit = availableUnits.find(u => u.id === e.target.value);
                        setTenantForm({
                          ...tenantForm,
                          unitId: e.target.value,
                          rentAmount: selectedUnit ? selectedUnit.rent.toString() : tenantForm.rentAmount
                        });
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">No specific unit</option>
                      {availableUnits.map(unit => (
                        <option key={unit.id} value={unit.id}>
                          Unit {unit.unitNumber} - {unit.type} - ${unit.rent.toLocaleString()}/mo
                        </option>
                      ))}
                    </select>
                    {availableUnits.length === 0 && (
                      <p className="mt-1 text-sm text-gray-500">
                        No available units in this property. You can add the tenant without a specific unit or create new units.
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        type="number"
                        value={tenantForm.rentAmount}
                        onChange={(e) => setTenantForm({ ...tenantForm, rentAmount: e.target.value })}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Move-in Date *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        type="date"
                        value={tenantForm.moveInDate}
                        onChange={(e) => setTenantForm({ ...tenantForm, moveInDate: e.target.value })}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Lease End Date *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        type="date"
                        value={tenantForm.leaseEndDate}
                        onChange={(e) => setTenantForm({ ...tenantForm, leaseEndDate: e.target.value })}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddTenantModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Add Tenant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Schedule Maintenance Modal */}
      {showMaintenanceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <Wrench className="h-6 w-6 mr-2 text-orange-600" />
                Schedule Maintenance for {property.name}
              </h2>
              <button
                onClick={() => setShowMaintenanceModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleScheduleMaintenance} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Maintenance Type *</label>
                  <select
                    value={maintenanceForm.type}
                    onChange={(e) => setMaintenanceForm({ ...maintenanceForm, type: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="routine">Routine Maintenance</option>
                    <option value="repair">Repair</option>
                    <option value="emergency">Emergency</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority *</label>
                  <select
                    value={maintenanceForm.priority}
                    onChange={(e) => setMaintenanceForm({ ...maintenanceForm, priority: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Scheduled Date *</label>
                  <input
                    type="date"
                    value={maintenanceForm.scheduledDate}
                    onChange={(e) => setMaintenanceForm({ ...maintenanceForm, scheduledDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Cost</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <DollarSign className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="number"
                      value={maintenanceForm.estimatedCost}
                      onChange={(e) => setMaintenanceForm({ ...maintenanceForm, estimatedCost: e.target.value })}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contractor/Service Provider</label>
                  <input
                    type="text"
                    value={maintenanceForm.contractor}
                    onChange={(e) => setMaintenanceForm({ ...maintenanceForm, contractor: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter contractor name or company"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  value={maintenanceForm.description}
                  onChange={(e) => setMaintenanceForm({ ...maintenanceForm, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Describe the maintenance work needed..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                <textarea
                  value={maintenanceForm.notes}
                  onChange={(e) => setMaintenanceForm({ ...maintenanceForm, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                  placeholder="Any additional notes or special instructions..."
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowMaintenanceModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center"
                >
                  <Wrench className="h-4 w-4 mr-2" />
                  Schedule Maintenance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewProperty;
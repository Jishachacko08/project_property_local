import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  Home,
  DollarSign,
  Maximize,
  Edit,
  Trash2,
  Users,
  CheckCircle,
  Clock,
  AlertTriangle,
  Save,
  X,
  Loader2, // Added: Import Loader2 icon for loader
} from 'lucide-react';
import { useApp, Property, Unit } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';

interface PropertyUnitsProps {
  property: Property;
  onBack: () => void;
}

const PropertyUnits: React.FC<PropertyUnitsProps> = ({ property, onBack }) => {
  const { units, tenants, addUnit, updateUnit, deleteUnit } = useApp();
  const { user } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUnit, setEditingUnit] = useState<Unit | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [unitToDelete, setUnitToDelete] = useState<Unit | null>(null);
  // Added: State for loading during operations
  const [isLoading, setIsLoading] = useState(false);
  // Added: State for submission status toast
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    unitNumber: '',
    type: 'studio' as Unit['type'],
    rent: '',
    size: '',
    status: 'available' as Unit['status'],
    description: '',
    amenities: [] as string[]
  });

  const propertyUnits = units.filter(u => u.propertyId === property.id);
  const availableUnits = propertyUnits.filter(u => u.status === 'available').length;
  const occupiedUnits = propertyUnits.filter(u => u.status === 'occupied').length;
  const maintenanceUnits = propertyUnits.filter(u => u.status === 'maintenance').length;

  const getUnitTypeIcon = (type: Unit['type']) => {
    return Home;
  };

  const getStatusColor = (status: Unit['status']) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'occupied': return 'bg-blue-100 text-blue-800';
      case 'maintenance': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Unit['status']) => {
    switch (status) {
      case 'available': return CheckCircle;
      case 'occupied': return Users;
      case 'maintenance': return AlertTriangle;
      default: return Clock;
    }
  };

  const getTenantForUnit = (unitId: string) => {
    return tenants.find(t => t.unitId === unitId);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Added: Validation for required fields
    if (!formData.unitNumber || !formData.rent || !formData.size) {
      setSubmissionStatus('Please fill in all required fields.');
      setTimeout(() => setSubmissionStatus(null), 3000);
      return;
    }
    // Added: Set loading state
    setIsLoading(true);
    try {
      if (editingUnit) {
        await updateUnit(editingUnit.id, {
          ...formData,
          rent: parseFloat(formData.rent),
          size: parseFloat(formData.size)
        });
        // Added: Success toast for update
        setSubmissionStatus('Unit updated successfully!');
        setEditingUnit(null);
      } else {
        await addUnit({
          ...formData,
          propertyId: property.id,
          rent: parseFloat(formData.rent),
          size: parseFloat(formData.size)
        });
        // Added: Success toast for add
        setSubmissionStatus('Unit added successfully!');
      }
      resetForm();
      setShowAddModal(false);
    } catch (error) {
      console.error('Error saving unit:', error);
      setSubmissionStatus('Failed to save unit. Please try again.');
    } finally {
      // Added: Clear loading state and toast after 3 seconds
      setIsLoading(false);
      setTimeout(() => setSubmissionStatus(null), 3000);
    }
  };

  const resetForm = () => {
    setFormData({
      unitNumber: '',
      type: 'studio',
      rent: '',
      size: '',
      status: 'available',
      description: '',
      amenities: []
    });
  };

  const handleEdit = (unit: Unit) => {
    setEditingUnit(unit);
    setFormData({
      unitNumber: unit.unitNumber,
      type: unit.type,
      rent: unit.rent.toString(),
      size: unit.size.toString(),
      status: unit.status,
      description: unit.description || '',
      amenities: unit.amenities
    });
    setShowAddModal(true);
  };

  const handleDelete = (unit: Unit) => {
    setUnitToDelete(unit);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (unitToDelete) {
      // Added: Set loading state
      setIsLoading(true);
      try {
        await deleteUnit(unitToDelete.id);
        // Added: Success toast for delete
        setSubmissionStatus('Unit deleted successfully!');
        setShowDeleteModal(false);
        setUnitToDelete(null);
      } catch (error) {
        console.error('Error deleting unit:', error);
        setSubmissionStatus('Failed to delete unit.');
      } finally {
        // Added: Clear loading state and toast after 3 seconds
        setIsLoading(false);
        setTimeout(() => setSubmissionStatus(null), 3000);
      }
    }
  };

  const handleAmenityToggle = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const availableAmenities = [
    'Air Conditioning', 'Balcony', 'In-unit Laundry', 'Dishwasher', 
    'Walk-in Closet', 'Garage', 'Garden', 'Fireplace', 'Central Air',
    'High Ceilings', 'Exposed Brick', 'City View', 'Pool Access',
    'Gym Access', 'Pet Friendly', 'Hardwood Floors', 'Updated Kitchen'
  ];

  return (
    <div className="space-y-8">
      {/* Added: Submission Status Toast */}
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
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            disabled={isLoading} // Added: Disable button during loading
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Property
          </button>
          <div className="h-6 w-px bg-gray-300"></div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Property Units</h1>
            <p className="mt-2 text-gray-600">{property.name} - {property.address}</p>
          </div>
        </div>
        {user?.role === 'admin' && (
          <button
            onClick={() => {
              resetForm();
              setEditingUnit(null);
              setShowAddModal(true);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            disabled={isLoading} // Added: Disable button during loading
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Unit
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-500 rounded-lg p-3">
              <Home className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-500">Total Units</div>
              <div className="text-2xl font-bold text-gray-900">{propertyUnits.length}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-500 rounded-lg p-3">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-500">Available</div>
              <div className="text-2xl font-bold text-gray-900">{availableUnits}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-500 rounded-lg p-3">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-500">Occupied</div>
              <div className="text-2xl font-bold text-gray-900">{occupiedUnits}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-orange-500 rounded-lg p-3">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-500">Maintenance</div>
              <div className="text-2xl font-bold text-gray-900">{maintenanceUnits}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Units Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {propertyUnits.map((unit) => {
          const TypeIcon = getUnitTypeIcon(unit.type);
          const StatusIcon = getStatusIcon(unit.status);
          const tenant = getTenantForUnit(unit.id);
          
          return (
            <div key={unit.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="bg-blue-100 rounded-lg p-2 mr-3">
                      <TypeIcon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Unit {unit.unitNumber}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(unit.status)}`}>
                        <StatusIcon className="h-3 w-3 mr-1 inline" />
                        {unit.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Type</span>
                    <span className="text-sm font-medium text-gray-900 capitalize">{unit.type}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Rent</span>
                    <span className="text-sm font-medium text-green-600">${unit.rent.toLocaleString()}/mo</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Size</span>
                    <span className="text-sm font-medium text-gray-900">{unit.size} sq ft</span>
                  </div>
                  {tenant && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Tenant</span>
                      <span className="text-sm font-medium text-blue-600">{tenant.name}</span>
                    </div>
                  )}
                </div>

                {unit.description && (
                  <p className="text-sm text-gray-600 mb-4">{unit.description}</p>
                )}

                {unit.amenities.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs text-gray-500 mb-2">Amenities</div>
                    <div className="flex flex-wrap gap-1">
                      {unit.amenities.slice(0, 3).map((amenity) => (
                        <span key={amenity} className="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded">
                          {amenity}
                        </span>
                      ))}
                      {unit.amenities.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded">
                          +{unit.amenities.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {user?.role === 'admin' && (
                  <div className="flex items-center justify-end space-x-2 pt-4 border-t">
                    <button 
                      onClick={() => handleEdit(unit)}
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Edit Unit"
                      disabled={isLoading} // Added: Disable button during loading
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(unit)}
                      className="text-gray-400 hover:text-red-600 transition-colors" 
                      title="Delete Unit"
                      disabled={isLoading} // Added: Disable button during loading
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {propertyUnits.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Home className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No units yet</h3>
          <p className="text-gray-600 mb-4">Get started by adding your first unit to this property.</p>
          {user?.role === 'admin' && (
            <button
              onClick={() => {
                resetForm();
                setEditingUnit(null);
                setShowAddModal(true);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              disabled={isLoading} // Added: Disable button during loading
            >
              Add First Unit
            </button>
          )}
        </div>
      )}

      {/* Add/Edit Unit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingUnit ? 'Edit Unit' : 'Add New Unit'}
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
                disabled={isLoading} // Added: Disable button during loading
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Unit Number *</label>
                  <input
                    type="text"
                    value={formData.unitNumber}
                    onChange={(e) => setFormData({...formData, unitNumber: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., A101, 2B, Main"
                    required
                    disabled={isLoading} // Added: Disable input during loading
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Unit Type *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value as Unit['type']})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={isLoading} // Added: Disable input during loading
                  >
                    <option value="studio">Studio</option>
                    <option value="1br">1 Bedroom</option>
                    <option value="2br">2 Bedroom</option>
                    <option value="3br">3 Bedroom</option>
                    <option value="4br">4+ Bedroom</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <DollarSign className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="number"
                      value={formData.rent}
                      onChange={(e) => setFormData({...formData, rent: e.target.value})}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      required
                      disabled={isLoading} // Added: Disable input during loading
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Size (sq ft) *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Maximize className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="number"
                      value={formData.size}
                      onChange={(e) => setFormData({...formData, size: e.target.value})}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="0"
                      min="0"
                      required
                      disabled={isLoading} // Added: Disable input during loading
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as Unit['status']})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={isLoading} // Added: Disable input during loading
                  >
                    <option value="available">Available</option>
                    <option value="occupied">Occupied</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Brief description of the unit..."
                  disabled={isLoading} // Added: Disable input during loading
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Amenities</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {availableAmenities.map((amenity) => (
                    <label key={amenity} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.amenities.includes(amenity)}
                        onChange={() => handleAmenityToggle(amenity)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        disabled={isLoading} // Added: Disable checkbox during loading
                      />
                      <span className="ml-2 text-sm text-gray-700">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                  disabled={isLoading} // Added: Disable button during loading
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isLoading} // Added: Disable button during loading
                >
                  {/* Added: Loader for add/update button */}
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      {editingUnit ? 'Update Unit' : 'Add Unit'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && unitToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Delete Unit</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete <strong>Unit {unitToDelete.unitNumber}</strong>? 
              This will also remove any associated tenants and their payment records. This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                disabled={isLoading} // Added: Disable button during loading
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading} // Added: Disable button during loading
              >
                {/* Added: Loader for delete button */}
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Deleting...
                  </>
                ) : (
                  'Delete Unit'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyUnits;

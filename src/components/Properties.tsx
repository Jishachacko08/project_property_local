// Properties.tsx
import React, { useState, useMemo, useEffect } from 'react';
import {
  Building,
  Plus,
  MapPin,
  DollarSign,
  Edit,
  Trash2,
  Eye,
  Home,
  Building2,
  Store,
  Grid3X3,
  List,
  Search,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import { useApp, Property } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';
import ViewProperty from './ViewProperty';
import EditProperty from './EditProperty';
import Compressor from 'compressorjs';


const Properties: React.FC = () => {
  const { properties, addProperty, deleteProperty, currency, formatCurrency, getUnitsByProperty, units } = useApp(); // Ensure currency and formatCurrency are accessed
  const { user } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewingProperty, setViewingProperty] = useState<Property | null>(null);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [propertyIdToDelete, setPropertyIdToDelete] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    type: 'apartment' as Property['type'],
    rent: '',
    status: 'available' as Property['status'],
    image: null as File | null,
  });
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);
  const [hasUnits, setHasUnits] = useState<{ [key: string]: boolean }>({});
  
  
    // Check if properties have units
    // useEffect(() => {
    //   const checkUnits = async () => {
    //     const unitChecks = await Promise.all(
    //       properties.map(async (property) => {
    //         const units = await getUnitsByProperty(property.id);
    //         return { id: property.id, hasUnits: units.length > 0 };
    //       })
    //     );
    //     const unitStatus = unitChecks.reduce((acc, { id, hasUnits }) => {
    //       acc[id] = hasUnits;
    //       return acc;
    //     }, {} as { [key: string]: boolean });
    //     setHasUnits(unitStatus);
    //   };
    //   checkUnits();
    // }, [properties, getUnitsByProperty]);

    useEffect(() => {
    const checkUnits = async () => {
      const unitChecks = await Promise.all(
        properties.map(async (property) => {
          const propertyUnits = await getUnitsByProperty(property.id);
          return { id: property.id, hasUnits: propertyUnits.length > 0 };
        })
      );
      const unitStatus = unitChecks.reduce((acc, { id, hasUnits }) => {
        acc[id] = hasUnits;
        return acc;
      }, {} as { [key: string]: boolean });
      setHasUnits(unitStatus);
    };
    checkUnits();
  }, [properties, getUnitsByProperty]);

  const filteredProperties = useMemo(() => {
    return properties.filter(
      (property) =>
        property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.type.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [properties, searchTerm]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setSubmissionStatus('Image size exceeds 5MB limit.');
        setTimeout(() => setSubmissionStatus(null), 3000);
        return;
      }
      new Compressor(file, {
        quality: 0.6,
        maxWidth: 800,
        success(compressedFile) {
          setFormData({ ...formData, image: compressedFile });
        },
        error(err) {
          console.error('Image compression error:', err);
          setSubmissionStatus('Failed to compress image.');
          setTimeout(() => setSubmissionStatus(null), 3000);
        },
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.address) {
      setSubmissionStatus('Please fill in all required fields.');
      setTimeout(() => setSubmissionStatus(null), 3000);
      return;
    }

    setIsLoading(true);

    try {
      await addProperty({
        ...formData,
        rent: parseFloat(formData.rent) || 0,
        image: formData.image || null,
      });
      setFormData({
        name: '',
        address: '',
        type: 'apartment',
        rent: '',
        status: 'available',
        image: null,
      });
      setSubmissionStatus('Property added successfully!');
    } catch (error) {
      console.error('Error adding property:', error);
      setSubmissionStatus('Failed to add property. Please try again.');
    } finally {
      setIsLoading(false);
      setShowAddModal(false);
      setTimeout(() => setSubmissionStatus(null), 3000);
    }
  };

  const getTypeIcon = (type: Property['type']) => {
    switch (type) {
      case 'apartment':
        return Home;
      case 'house':
        return Building2;
      case 'commercial':
        return Store;
      default:
        return Building;
    }
  };

  const getStatusColor = (status: Property['status']) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'occupied':
        return 'bg-blue-100 text-blue-800';
      case 'maintenance':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewProperty = (property: Property) => {
    setViewingProperty(property);
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
  };

  const handleBackToList = () => {
    setViewingProperty(null);
    setEditingProperty(null);
  };

  const handleEditFromView = () => {
    if (viewingProperty) {
      setEditingProperty(viewingProperty);
      setViewingProperty(null);
    }
  };

  const handleBackToView = () => {
    if (editingProperty) {
      setViewingProperty(editingProperty);
      setEditingProperty(null);
    }
  };

  const handleEditSuccess = () => {
    if (editingProperty) {
      const updatedProperty = properties.find((p) => p.id === editingProperty.id);
      if (updatedProperty) {
        setViewingProperty(updatedProperty);
      }
    }
    setEditingProperty(null);
  };

  const handleDelete = (id: string) => {
    setPropertyIdToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (propertyIdToDelete) {
      setIsLoading(true);
      try {
        await deleteProperty(propertyIdToDelete);
        setSubmissionStatus('Property deleted successfully!');
      } catch (error) {
        console.error('Error deleting property:', error);
        setSubmissionStatus('Failed to delete property.');
      } finally {
        setIsLoading(false);
        setShowDeleteModal(false);
        setPropertyIdToDelete(null);
        setTimeout(() => setSubmissionStatus(null), 3000);
      }
    }
  };

  if (editingProperty) {
    return (
      <EditProperty
        property={editingProperty}
        onBack={viewingProperty ? handleBackToView : handleBackToList}
        onSuccess={handleEditSuccess}
      />
    );
  }

  if (viewingProperty) {
    return (
      <ViewProperty
        property={viewingProperty}
        onBack={handleBackToList}
        onEdit={handleEditFromView}
      />
    );
  }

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

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Properties</h1>
          <p className="mt-2 text-gray-600">Manage your rental properties</p>
        </div>
        {user?.role === 'admin' && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            disabled={isLoading}
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Property
          </button>
        )}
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
            placeholder="Search properties..."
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

      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => {
            const TypeIcon = getTypeIcon(property.type);
            const propertyUnits = units.filter((u) => u.propertyId === property.id);
            return (
              <div
                key={property.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleViewProperty(property)}
              >
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={`http://127.0.0.1:8000/storage/${property.image}`}
                    alt={property.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.currentTarget.src = '/placeholder-image.jpg';
                    }}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{property.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(property.status)}`}>
                      {property.status}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600 mb-2">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="text-sm truncate">{property.address}</span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-gray-600">
                      <TypeIcon className="h-4 w-4 mr-2" />
                      <span className="text-sm capitalize">{property.type}</span>
                    </div>
                    <div className="flex items-center text-green-600 font-semibold">
                      {/* <span>{formatCurrency(property.rent)}/mo</span> */}
                      <span>  {formatCurrency(
                          hasUnits[property.id]
                            ? propertyUnits.reduce((sum, unit) => sum + unit.rent, 0)
                            : property.rent
                        )}/mo</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">Added {property.createdAt.toLocaleDateString()}</div>
                    <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleViewProperty(property)}
                        className="text-gray-400 hover:text-blue-600 transition-colors"
                        title="View Details"
                        disabled={isLoading}
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {user?.role === 'admin' && (
                        <>
                          <button
                            onClick={() => handleEditProperty(property)}
                            className="text-gray-400 hover:text-blue-600 transition-colors"
                            title="Edit Property"
                            disabled={isLoading}
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(property.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors"
                            title="Delete Property"
                            disabled={isLoading}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {viewMode === 'list' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rent</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Added</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProperties.map((property) => {
                  const TypeIcon = getTypeIcon(property.type);
                  return (
                    <tr
                      key={property.id}
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleViewProperty(property)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img
                            src={`http://127.0.0.1:8000/storage/${property.image}`}
                            alt={property.name}
                            className="h-10 w-10 rounded-lg object-cover mr-3"
                            onError={(e) => {
                              e.currentTarget.src = '/placeholder-image.jpg';
                            }}
                          />
                          <div>
                            <div className="text-sm font-medium text-gray-900">{property.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{property.address}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-900">
                          <TypeIcon className="h-4 w-4 mr-2" />
                          <span className="capitalize">{property.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{formatCurrency(property.rent)}/mo</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(property.status)}`}>
                          {property.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{property.createdAt.toLocaleDateString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleViewProperty(property)}
                            className="text-gray-400 hover:text-blue-600 transition-colors"
                            title="View Details"
                            disabled={isLoading}
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          {user?.role === 'admin' && (
                            <>
                              <button
                                onClick={() => handleEditProperty(property)}
                                className="text-gray-400 hover:text-blue-600 transition-colors"
                                title="Edit Property"
                                disabled={isLoading}
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(property.id)}
                                className="text-gray-400 hover:text-red-600 transition-colors"
                                title="Delete Property"
                                disabled={isLoading}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </>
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
      )}

      {filteredProperties.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">{searchTerm ? 'No properties found' : 'No properties yet'}</h3>
          <p className="text-gray-600 mb-4">
            {searchTerm ? "Try adjusting your search terms to find what you're looking for." : 'Get started by adding your first property to the system.'}
          </p>
          {!searchTerm && user?.role === 'admin' && (
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              disabled={isLoading}
            >
              Add First Property
            </button>
          )}
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Property</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Property Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type<span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Property['type'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Monthly Rent<span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.rent}
                  onChange={(e) => setFormData({ ...formData, rent: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status<span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as Property['status'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isLoading}
                >
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Property Image (Max 5MB)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  disabled={isLoading}
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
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
                      <Loader2 className="h-5 w-5 animate-spin mr-2" />
                      Submitting...
                    </>
                  ) : (
                    'Add Property'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6">
            <div className="flex items-center justify-center mb-4">
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 text-center mb-4">Confirm Deletion</h2>
            <p className="text-gray-600 text-center mb-6">
              Are you sure you want to delete this property? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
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
    </div>
  );
};

export default Properties;
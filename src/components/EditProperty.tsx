import React, { useState } from 'react';
import {
  ArrowLeft,
  Building,
  MapPin,
  DollarSign,
  Save,
  Home,
  Building2,
  Store,
  Loader2,
} from 'lucide-react';
import { useApp, Property } from '../contexts/AppContext';

interface EditPropertyProps {
  property: Property;
  onBack: () => void;
  onSuccess: () => void;
}

const EditProperty: React.FC<EditPropertyProps> = ({ property, onBack, onSuccess }) => {
  const { updateProperty, currency, formatCurrency  } = useApp();
  const [formData, setFormData] = useState({
    name: property.name,
    address: property.address,
    type: property.type,
    rent: property.rent.toString(),
    status: property.status,
    image: property.image || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<string | null>(null);

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   // setIsSubmitting(true);
  //   setIsLoading(true);
  //   try {
  //     updateProperty(property.id, {
  //       ...formData,
  //       rent: parseFloat(formData.rent)
  //     });
  //     onSuccess();
  //     onBack();
  //   } catch (error) {
  //     console.error('Error updating property:', error);
  //   } finally {
  //     setIsLoading(false);
  //     setIsSubmitting(false);
  //     setTimeout(() => setSubmissionStatus(null), 3000);
  //   }
  // };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.rent) {
      setSubmissionStatus('Please fill in all required fields.');
      setTimeout(() => setSubmissionStatus(null), 3000);
      return;
    }

    setIsLoading(true);

    try {
      await updateProperty(property.id, {
        ...formData,
        rent: parseFloat(formData.rent) || 0,
        image: formData.image || property.image, // Fallback to existing image if no new file
      });
      setSubmissionStatus('Property updated successfully!');
      onSuccess();
      onBack();
    } catch (error) {
      console.error('Error updating property:', error);
      setSubmissionStatus('Failed to update property. Please try Isubmitting');
    } finally {
      setIsLoading(false);
      setTimeout(() => setSubmissionStatus(null), 3000);
    }
  };

  return (
    <div className="space-y-8">
      {submissionStatus && (
        <div
          className={`fixed top-4 right-4 px-4 py-2 rounded-lg shadow-lg z-50 text-white ${submissionStatus.includes('successfully') ? 'bg-green-600' : 'bg-red-600'
            }`}
        >
          {submissionStatus}
        </div>
      )}
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Property Details
        </button>
        <div className="h-6 w-px bg-gray-300"></div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Property</h1>
          <p className="mt-2 text-gray-600">Update property information and details</p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-2xl">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Building className="h-5 w-5 mr-2" />
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter property name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Type *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as Property['type'] })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="Enter full address"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Information Section */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <DollarSign className="h-5 w-5 mr-2" />
                Financial Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Rent *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      
                       <p className="h-5 w-5 text-gray-400">{currency.symbol}</p>
                    </div>
                    <input
                      type="number"
                      value={formData.rent}
                      onChange={(e) => setFormData({ ...formData, rent: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as Property['status'] })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="available">Available</option>
                    <option value="occupied">Occupied</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Image Section */}
            {/* <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Property Image
              </h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image URL (Optional)
                </label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="https://example.com/image.jpg"
                />
                <p className="mt-2 text-sm text-gray-500">
                  Leave empty to use default image
                </p>
              </div>
            </div> */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setFormData({ ...formData, image: e.target.files[0] });
                  }
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />

              <div className="mt-4">
                {formData.image || property.image ? (
                  <img
                    src={
                      formData.image instanceof File
                        ? URL.createObjectURL(formData.image) // Preview new image
                        : `http://127.0.0.1:8000/storage/${property.image}` // Fallback to existing image
                    }
                    alt="Property Preview"
                    className="w-48 h-32 object-cover rounded"
                  />
                ) : (
                  <div className="w-48 h-32 flex items-center justify-center bg-gray-100 border border-gray-300 rounded text-gray-500 text-sm">
                    No image available
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-6 border-t">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Cancel
              </button>
              {/* <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                <Save className="h-5 w-5 mr-2" />
                {isSubmitting ? 'Saving Changes...' : 'Save Changes'}
                {isLoading ? (
                                    <>
                                      <Loader2 className="h-5 w-5 animate-spin mr-2" />
                                     Saving Changes...
                                    </>
                                  ) : (
                                    'Edit Property'
                                  )}
              </button> */}
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5 mr-2" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProperty;


























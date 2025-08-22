import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  DollarSign,
  Calendar,
  Save,
  X,
  Loader2,
} from 'lucide-react';
import { useApp, Tenant, Unit } from '../contexts/AppContext';

interface EditTenantProps {
  tenant: Tenant;
  onBack: () => void;
  onSuccess: (updatedTenant: Tenant) => void;
}

const EditTenant: React.FC<EditTenantProps> = ({ tenant, onBack, onSuccess }) => {
  const { properties, getUnitsByProperty, updateTenant } = useApp();
  const [formData, setFormData] = useState({
    name: tenant.name,
    email: tenant.email,
    phone: tenant.phone,
    propertyId: tenant.propertyId,
    unitIds: tenant.unitIds || [],
    rentAmount: tenant.rentAmount.toString(),
    moveInDate: tenant.moveInDate.toISOString().split('T')[0],
    leaseEndDate: tenant.leaseEndDate.toISOString().split('T')[0],
    status: tenant.status,
    avatar: null as File | null, 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableUnits, setAvailableUnits] = useState<Unit[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [avatarPreview, setAvatarPreview] = useState<string>(tenant.avatar || '/tenant.jpeg');

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^(\+\d{1,3}\s?)?(\(\d{3}\)|\d{3})[\s-]?\d{3}[\s-]?\d{4}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format (e.g., (123) 456-7890 or +1 123-456-7890)';
    }
    if (!formData.propertyId) newErrors.propertyId = 'Property is required';
    if (formData.unitIds.length === 0) newErrors.unitIds = 'At least one unit is required';
    if (!formData.rentAmount) {
      newErrors.rentAmount = 'Rent amount is required';
    } else if (isNaN(parseFloat(formData.rentAmount)) || parseFloat(formData.rentAmount) <= 0) {
      newErrors.rentAmount = 'Rent amount must be a positive number';
    }
    if (!formData.moveInDate) newErrors.moveInDate = 'Move-in date is required';
    if (!formData.leaseEndDate) {
      newErrors.leaseEndDate = 'Lease end date is required';
    } else if (formData.moveInDate && new Date(formData.leaseEndDate) <= new Date(formData.moveInDate)) {
      newErrors.leaseEndDate = 'Lease end date must be after move-in date';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // useEffect(() => {
  //   if (formData.propertyId) {
  //     getUnitsByProperty(formData.propertyId).then((units) => {
  //       setAvailableUnits(units.filter((unit) => unit.status === 'available' || formData.unitIds.includes(unit.id)));
  //       setErrors((prev) => ({ ...prev, unitIds: '', rentAmount: '' }));
  //     });
  //   } else {
  //     setAvailableUnits([]);
  //     setFormData((prev) => ({ ...prev, unitIds: [], rentAmount: '' }));
  //     setErrors((prev) => ({ ...prev, unitIds: '', rentAmount: '' }));
  //   }
  // }, [formData.propertyId, getUnitsByProperty]);
   useEffect(() => {
      if (formData.propertyId) {
        getUnitsByProperty(formData.propertyId).then((units) => {
          // Filter units to include only those that are available or already selected
          const filteredUnits = units.filter(
            (unit) => unit.status === 'available' || formData.unitIds.includes(unit.id)
          );
          setAvailableUnits(filteredUnits);
  
          // Only keep unitIds that exist in the new availableUnits
          const validUnitIds = formData.unitIds.filter((unitId) =>
            filteredUnits.some((unit) => unit.id === unitId)
          );
          setFormData((prev) => ({
            ...prev,
            unitIds: validUnitIds,
            rentAmount: validUnitIds.length
              ? filteredUnits
                  .filter((unit) => validUnitIds.includes(unit.id))
                  .reduce((sum, unit) => sum + unit.rent, 0)
                  .toString()
              : '',
          }));
          setErrors((prev) => ({ ...prev, unitIds: '', rentAmount: '' }));
        });
      } else {
        setAvailableUnits([]);
        setFormData((prev) => ({ ...prev, unitIds: [], rentAmount: '' }));
        setErrors((prev) => ({ ...prev, unitIds: '', rentAmount: '' }));
      }
    }, [formData.propertyId, getUnitsByProperty]);

  useEffect(() => {
    if (formData.unitIds.length > 0) {
      const selectedUnits = availableUnits.filter((unit) => formData.unitIds.includes(unit.id));
      const totalRent = selectedUnits.reduce((sum, unit) => sum + unit.rent, 0);
      setFormData((prev) => ({ ...prev, rentAmount: totalRent.toString() }));
      setErrors((prev) => ({ ...prev, rentAmount: '' }));
    } else {
      setFormData((prev) => ({ ...prev, rentAmount: '' }));
      setErrors((prev) => ({ ...prev, rentAmount: '' }));
    }
  }, [formData.unitIds, availableUnits]);

  const handleUnitSelect = (unitId: string) => {
    setFormData((prev) => ({
      ...prev,
      unitIds: prev.unitIds.includes(unitId)
        ? prev.unitIds
        : [...prev.unitIds, unitId],
    }));
    setErrors((prev) => ({ ...prev, unitIds: '' }));
  };

  const handleUnitRemove = (unitId: string) => {
    setFormData((prev) => ({
      ...prev,
      unitIds: prev.unitIds.filter((id) => id !== unitId),
    }));
  };
    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        setFormData((prev) => ({ ...prev, avatar: file }));
        setAvatarPreview(URL.createObjectURL(file));
        setErrors((prev) => ({ ...prev, avatar: '' }));
      }
    };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    const newErrors = { ...errors };
    switch (field) {
      case 'name':
        newErrors.name = value.trim() ? '' : 'Full name is required';
        break;
      case 'email':
        newErrors.email = value ? (/\S+@\S+\.\S+/.test(value) ? '' : 'Invalid email format') : 'Email is required';
        break;
      case 'phone':
        newErrors.phone = value
          ? /^(\+\d{1,3}\s?)?(\(\d{3}\)|\d{3})[\s-]?\d{3}[\s-]?\d{4}$/.test(value)
            ? ''
            : 'Invalid phone number format (e.g., (123) 456-7890 or +1 123-456-7890)'
          : 'Phone number is required';
        break;
      case 'propertyId':
        newErrors.propertyId = value ? '' : 'Property is required';
        if (!value) {
          newErrors.unitIds = 'At least one unit is required';
          newErrors.rentAmount = 'Rent amount is required';
        }
        break;
      case 'moveInDate':
        newErrors.moveInDate = value ? '' : 'Move-in date is required';
        if (value && formData.leaseEndDate && new Date(formData.leaseEndDate) <= new Date(value)) {
          newErrors.leaseEndDate = 'Lease end date must be after move-in date';
        } else {
          newErrors.leaseEndDate = '';
        }
        break;
      case 'leaseEndDate':
        newErrors.leaseEndDate = value
          ? formData.moveInDate && new Date(value) <= new Date(formData.moveInDate)
            ? 'Lease end date must be after move-in date'
            : ''
          : 'Lease end date is required';
        break;
    }
    setErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
   

      return;
    }
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const updatedTenant = await updateTenant(tenant.id, {
        ...formData,
        rentAmount: parseFloat(formData.rentAmount),
        moveInDate: new Date(formData.moveInDate),
        leaseEndDate: new Date(formData.leaseEndDate),
        avatar: formData.avatar, 
      });
      setTimeout(() => {
        onSuccess(updatedTenant);
        onBack();
      }, 100);
    } catch (error) {
      console.error('Error updating tenant:', error);
      setErrors({ submit: 'Failed to update tenant. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Tenant Details
        </button>
        <div className="h-6 w-px bg-gray-300"></div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Tenant</h1>
          <p className="mt-2 text-sm text-gray-600">Update tenant information and lease details</p>
        </div>
      </div>

      <div className="max-w-2xl">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <User className="h-5 w-5 mr-2" />
                Personal Information
              </h3>
              <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Profile Picture
                  </label>
                  <div className="flex items-center space-x-4">
                    <img
                      src={avatarPreview}
                      alt="Avatar Preview"
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <div>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/jpg,image/gif"
                        onChange={handleAvatarChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      />
                      <p className="mt-1 text-sm text-gray-500">JPEG, PNG, JPG, or GIF (Max 2MB)</p>
                    </div>
                  </div>
                  {errors.avatar && <p className="mt-1 text-sm text-red-500">{errors.avatar}</p>}
                </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={`w-full px-4 py-3 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                    placeholder="Enter full name"
                    required
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                      placeholder="Enter email address"
                      required
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Property & Lease Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property *
                  </label>
                  <select
                    value={formData.propertyId}
                    onChange={(e) => handleChange('propertyId', e.target.value)}
                    className={`w-full px-4 py-3 border ${errors.propertyId ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                    required
                  >
                    <option value="">Select a property</option>
                    {properties.map((property) => (
                      <option key={property.id} value={property.id}>
                        {property.name} - {property.address}
                      </option>
                    ))}
                  </select>
                  {errors.propertyId && <p className="mt-1 text-sm text-red-500">{errors.propertyId}</p>}
                </div>
                {/* <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Units *
                  </label>
                  {availableUnits.length === 0 && formData.propertyId ? (
                    <p className="text-sm text-red-500">This property has no units available</p>
                  ) : (
                    <>
                      <select
                        value=""
                        onChange={(e) => handleUnitSelect(e.target.value)}
                        className={`w-full px-4 py-3 border ${errors.unitIds ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                        disabled={!formData.propertyId}
                      >
                        <option value="">Select units</option>
                        {availableUnits
                          .filter((unit) => !formData.unitIds.includes(unit.id))
                          .map((unit) => (
                            <option key={unit.id} value={unit.id}>
                              {unit.unitNumber} - {unit.type} (${unit.rent.toLocaleString()})
                            </option>
                          ))}
                      </select>
                      {errors.unitIds && <p className="mt-1 text-sm text-red-500">{errors.unitIds}</p>}
                      {formData.unitIds.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {formData.unitIds.map((unitId) => {
                            const unit = availableUnits.find((u) => u.id === unitId);
                            return unit ? (
                              <div
                                key={unitId}
                                className="flex items-center bg-gray-100 rounded-full px-3 py-1 text-sm"
                              >
                                <span>{unit.unitNumber}</span>
                                <button
                                  type="button"
                                  onClick={() => handleUnitRemove(unitId)}
                                  className="ml-2 text-red-500 hover:text-red-700"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ) : null;
                          })}
                        </div>
                      )}
                    </>
                  )}
                </div> */}
                {formData.propertyId && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Units *
                    </label>

                    {availableUnits.length > 0 ? (
                      <>
                        <select
                          value=""
                          onChange={(e) => handleUnitSelect(e.target.value)}
                          className={`w-full px-4 py-3 border ${errors.unitIds ? 'border-red-500' : 'border-gray-300'
                            } rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                        >
                          <option value="">Select a unit</option>
                          {availableUnits
                            .filter((unit) => !formData.unitIds.includes(unit.id))
                            .map((unit) => (
                              <option key={unit.id} value={unit.id}>
                                {unit.unitNumber} - {unit.type} (${unit.rent.toLocaleString()})
                              </option>
                            ))}
                        </select>

                        {/* {formData.unitIds.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {formData.unitIds.map((unitId) => {
                              const unit = availableUnits.find((u) => u.id === unitId);
                              return  (
                                <div
                                  key={unitId}
                                  className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full"
                                >
                                  <span>{unit?.unitNumber || 'Unknown'}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleUnitRemove(unitId)}
                                    className="ml-2 text-blue-600 hover:text-blue-800"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )} */}
                         {formData.unitIds.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {formData.unitIds.map((unitId) => {
                              const unit = availableUnits.find((u) => u.id === unitId);
                              // Only render units that exist in availableUnits
                              return unit ? (
                                <div
                                  key={unitId}
                                  className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full"
                                >
                                  <span>{unit.unitNumber}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleUnitRemove(unitId)}
                                    className="ml-2 text-blue-600 hover:text-blue-800"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                              ) : null;
                            })}
                          </div>
                        )}
                      </>
                    ) : (
                      <p className="text-sm text-gray-500">
                        This property has no units available
                      </p>
                    )}

                    {errors.unitIds && (
                      <p className="mt-1 text-sm text-red-500">{errors.unitIds}</p>
                    )}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Monthly Rent *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="number"
                      value={formData.rentAmount}
                      className={`w-full pl-10 pr-4 py-3 border ${errors.rentAmount ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                      placeholder="0.00"
                      readOnly
                    />
                  </div>
                  {errors.rentAmount && <p className="mt-1 text-sm text-red-500">{errors.rentAmount}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Move-in Date *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="date"
                      value={formData.moveInDate}
                      onChange={(e) => handleChange('moveInDate', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 border ${errors.moveInDate ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                      required
                    />
                  </div>
                  {errors.moveInDate && <p className="mt-1 text-sm text-red-500">{errors.moveInDate}</p>}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lease End Date *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="date"
                      value={formData.leaseEndDate}
                      onChange={(e) => handleChange('leaseEndDate', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 border ${errors.leaseEndDate ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors`}
                      required
                    />
                  </div>
                  {errors.leaseEndDate && <p className="mt-1 text-sm text-red-500">{errors.leaseEndDate}</p>}
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6 border-t">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                <Save className="h-5 w-5 mr-2" />
                {/* {isSubmitting ? 'Updating Tenant...' : 'Update Tenant'} */}
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Updating Tenant...
                  </>
                ) : (
                  'Update Tenant'
                )}
              </button>
            </div>
            {errors.submit && <p className="text-sm text-red-500 text-center">{errors.submit}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditTenant;
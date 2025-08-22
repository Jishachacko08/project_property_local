import React, { useState, useEffect } from 'react';
import { FileCheck, Plus, Edit, Trash2, Eye, Printer, Save, X, AlertTriangle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

interface AgreementTemplate {
  id: string;
  name: string;
  type: 'lease' | 'rental' | 'maintenance' | 'custom';
  content: string;
  parameters: AgreementParameter[];
  createdAt: string;
  updatedAt: string;
}

interface AgreementParameter {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'currency' | 'select';
  required: boolean;
  defaultValue?: string;
  options?: string[];
  placeholder?: string;
}

interface GeneratedAgreement {
  id: string;
  templateId: string;
  templateName: string;
  tenantId: string;
  tenantName: string;
  propertyId: string;
  propertyName: string;
  parameters: { [key: string]: string };
  content: string;
  status: 'draft' | 'finalized' | 'signed';
  createdAt: string;
  updatedAt: string;
}

interface Property {
  id: string;
  name: string;
  tenant_id: string; // Adjusted to match Laravel model
}

const Agreements: React.FC = () => {
  const { tenants } = useApp(); // Removed properties from context since we'll fetch dynamically
  const [activeTab, setActiveTab] = useState<'templates' | 'agreements'>('templates');
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<AgreementTemplate | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<AgreementTemplate | null>(null);
  const [previewAgreement, setPreviewAgreement] = useState<GeneratedAgreement | null>(null);
  const [templates, setTemplates] = useState<AgreementTemplate[]>([]);
  const [agreements, setAgreements] = useState<GeneratedAgreement[]>([]);
  const [isLoadingProperties, setIsLoadingProperties] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreementIdToDelete, setAgreementIdToDelete] = useState<string | null>(null);
  const [tempalteIdToDelete, setTemplateIdToDelete] = useState<string | null>(null);
  const [showTemplateDeleteModal, setShowTemplateDeleteModal] = useState(false);
  const [templateForm, setTemplateForm] = useState({
    name: '',
    type: 'lease' as AgreementTemplate['type'],
    content: '',
    parameters: [] as AgreementParameter[],
  });
  const [generateForm, setGenerateForm] = useState({
    templateId: '',
    tenantId: '',
    propertyId: '',
    parameters: {} as { [key: string]: string },
  });
  const [properties, setProperties] = useState<Property[]>([]); // State for dynamic properties
  const [error, setError] = useState<string | null>(null);

  // Fetch templates and agreements on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    const fetchTemplates = async () => {
      try {
        const response = await api.get('/agreement-templates');
        setTemplates(response.data.map((t: any) => ({
          ...t,
          createdAt: t.created_at,
          updatedAt: t.updated_at,
        })));
      } catch (error) {
        setError('Failed to fetch templates');
        console.error('Error fetching templates:', error);
      }
    };

    const fetchAgreements = async () => {
      try {
        const response = await api.get('/agreements');
        setAgreements(response.data.map((a: any) => ({
          ...a,
          templateId: a.template_id,
          tenantId: a.tenant_id,
          propertyId: a.property_id,
          tenantName: a.tenant ? a.tenant.name : '',
          propertyName: a.property ? a.property.name : '',
          templateName: a.template_name || '',
          createdAt: a.created_at,
          updatedAt: a.updated_at,
          parameters: a.variables,
        })));
      } catch (error) {
        // setError('Failed to fetch agreements');
        // console.error('Error fetching agreements:', error);
      }
    };

    fetchTemplates();
    fetchAgreements();
  }, []);

  const handleTenantChange = async (tenantId: string) => {
    setGenerateForm({ ...generateForm, tenantId, propertyId: '' });
    if (tenantId) {
      try {
        const response = await api.get(`/properties/tenant/${tenantId}`);
        console.log('Fetched properties:', response.data.properties); // Debug
        setProperties(response.data.properties || []);
      } catch (error) {
        console.error('Error fetching properties:', error);
        setError('Failed to load properties for this tenant');
        setProperties([]);
      }
    } else {
      setProperties([]);
    }
  };

  const handleCreateTemplate = () => {
    setEditingTemplate(null);
    setTemplateForm({
      name: '',
      type: 'lease',
      content: '',
      parameters: [],
    });
    setShowTemplateModal(true);
  };

  const handleEditTemplate = (template: AgreementTemplate) => {
    setEditingTemplate(template);
    setTemplateForm({
      name: template.name,
      type: template.type,
      content: template.content,
      parameters: [...template.parameters],
    });
    setShowTemplateModal(true);
  };

  const handleSaveTemplate = async () => {
    try {
      if (editingTemplate) {
        const response = await api.put(`/agreement-templates/${editingTemplate.id}`, templateForm);
        setTemplates(prev =>
          prev.map(t => (t.id === editingTemplate.id ? { ...response.data, createdAt: response.data.created_at, updatedAt: response.data.updated_at } : t))
        );
      } else {
        const response = await api.post('/agreement-templates', templateForm);
        setTemplates(prev => [...prev, { ...response.data, createdAt: response.data.created_at, updatedAt: response.data.updated_at }]);
      }
      setShowTemplateModal(false);
      setError(null);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to save template');
      console.error('Error saving template:', error);
    }
  };

  const handleDeleteTemplate = async (templateId: string) => {
    try {
      await api.delete(`/agreement-templates/${templateId}`);
      setTemplates(prev => prev.filter(t => t.id !== templateId));
      setError(null);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to delete template');
      console.error('Error deleting template:', error);
    }
  };
  const confirmDelete = async () => {
    if (agreementIdToDelete) {
      await handleDeleteTemplate(agreementIdToDelete);
      setShowDeleteModal(false);
      setAgreementIdToDelete(null);
    }
  };

  // Function to open the delete confirmation modal
  const openDeleteModal = (templateId: string) => {
    setAgreementIdToDelete(templateId);
    setShowDeleteModal(true);
  };

  const handleGenerateAgreement = (template: AgreementTemplate) => {
    setSelectedTemplate(template);
    setGenerateForm({
      templateId: template.id,
      tenantId: '',
      propertyId: '',
      parameters: template.parameters.reduce((acc, param) => ({
        ...acc,
        [param.name]: param.defaultValue || '',
      }), {}),
    });
    setShowGenerateModal(true);
  };

  // const handleSaveAgreement = async () => {
  //   if (!selectedTemplate) return;

  //   try {
  //     const response = await api.post('/agreements', {
  //       template_id: generateForm.templateId,
  //       tenant_id: generateForm.tenantId,
  //       property_id: generateForm.propertyId,
  //       parameters: generateForm.parameters,
  //     });
  //     setAgreements(prev => [...prev, {
  //       ...response.data,
  //       templateId: response.data.template_id,
  //       tenantId: response.data.tenant_id,
  //       propertyId: response.data.property_id,
  //       tenantName: response.data.tenant ? response.data.tenant.name : '',
  //       propertyName: response.data.property ? response.data.property.name : '',
  //       templateName: response.data.template_name || '',
  //       createdAt: response.data.created_at,
  //       updatedAt: response.data.updated_at,
  //       parameters: response.data.variables,
  //     }]);
  //     setShowGenerateModal(false);
  //     setError(null);
  //   } catch (error: any) {
  //     setError(error.response?.data?.message || 'Failed to generate agreement');
  //     console.error('Error generating agreement:', error);
  //   }
  // };
  const handleSaveAgreement = async () => {
    if (!selectedTemplate) return;

    try {
      const response = await api.post('/agreements', {
        template_id: generateForm.templateId,
        tenant_id: generateForm.tenantId,
        property_id: generateForm.propertyId,
        parameters: generateForm.parameters,
      });
      console.log('New agreement response:', response.data); // Debug the response
      setAgreements(prev => [...prev, {
        ...response.data,
        templateId: response.data.template_id,
        tenantId: response.data.tenant_id,
        propertyId: response.data.property_id,
        tenantName: response.data.tenant ? response.data.tenant.name : '',
        propertyName: response.data.property ? response.data.property.name : '',
        templateName: response.data.template_name || '',
        createdAt: response.data.created_at,
        updatedAt: response.data.updated_at,
        parameters: response.data.variables,
      }]);
      setShowGenerateModal(false);
      setError(null);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to generate agreement');
      console.error('Error generating agreement:', error);
    }
  };

  const handleDeleteAgreement = async (agreementId: string) => {
    try {
      await api.delete(`/agreements/${agreementId}`);
      setAgreements(prev => prev.filter(a => a.id !== agreementId));
      setError(null);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to delete agreement');
      console.error('Error deleting agreement:', error);
    }
  };
  const templateConfirmDelete = async () => {
    if (tempalteIdToDelete) {
      await handleDeleteAgreement(tempalteIdToDelete);
      setShowTemplateDeleteModal(false);
      setTemplateIdToDelete(null);
    }
  };

  // Function to open the delete confirmation modal
  const templateOpenDeleteModal = (agreementId: string) => {
    setTemplateIdToDelete(agreementId);
    setShowTemplateDeleteModal(true);
  };

  const handlePreviewAgreement = async (agreement: GeneratedAgreement) => {
    try {
      const response = await api.get(`/agreements/${agreement.id}`);
      setPreviewAgreement({
        ...response.data,
        templateId: response.data.template_id,
        tenantId: response.data.tenant_id,
        propertyId: response.data.property_id,
        tenantName: response.data.tenant ? response.data.tenant.name : '',
        propertyName: response.data.property ? response.data.property.name : '',
        templateName: response.data.template_name || '',
        createdAt: response.data.created_at,
        updatedAt: response.data.updated_at,
        parameters: response.data.variables,
      });
      setShowPreviewModal(true);
      setError(null);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to preview agreement');
      console.error('Error previewing agreement:', error);
    }
  };

  const handlePrintAgreement = (agreement: GeneratedAgreement) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${agreement.templateName} - ${agreement.tenantName}</title>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; margin: 40px; }
              h1 { text-align: center; margin-bottom: 30px; }
              .content { white-space: pre-line; }
            </style>
          </head>
          <body>
            <div class="content">${agreement.content}</div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const addParameter = () => {
    const newParam: AgreementParameter = {
      id: Date.now().toString(),
      name: '',
      label: '',
      type: 'text',
      required: false,
    };
    setTemplateForm(prev => ({
      ...prev,
      parameters: [...prev.parameters, newParam],
    }));
  };

  const updateParameter = (index: number, updates: Partial<AgreementParameter>) => {
    setTemplateForm(prev => ({
      ...prev,
      parameters: prev.parameters.map((param, i) =>
        i === index ? { ...param, ...updates } : param
      ),
    }));
  };

  const removeParameter = (index: number) => {
    setTemplateForm(prev => ({
      ...prev,
      parameters: prev.parameters.filter((_, i) => i !== index),
    }));
  };

  const getTypeIcon = (type: AgreementTemplate['type']) => {
    switch (type) {
      case 'lease': return FileCheck;
      case 'rental': return FileCheck;
      case 'maintenance': return FileCheck;
      default: return FileCheck;
    }
  };

  const getStatusColor = (status: GeneratedAgreement['status']) => {
    switch (status) {
      case 'draft': return 'bg-orange-100 text-orange-800';
      case 'finalized': return 'bg-blue-100 text-blue-800';
      case 'signed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agreements</h1>
          <p className="mt-2 text-gray-600">Manage agreement templates and generate custom agreements</p>
        </div>
        <button
          onClick={handleCreateTemplate}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Create Template
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('templates')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'templates'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
          >
            Templates ({templates.length})
          </button>
          <button
            onClick={() => setActiveTab('agreements')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'agreements'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
          >
            Generated Agreements ({agreements.length})
          </button>
        </nav>
      </div>

      {/* Templates Tab */}
      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => {
            const TypeIcon = getTypeIcon(template.type);
            return (
              <div key={template.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="bg-blue-100 rounded-lg p-2 mr-3">
                      <TypeIcon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                      <span className="text-sm text-gray-500 capitalize">{template.type}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="text-sm text-gray-600">
                    Parameters: {template.parameters.length}
                  </div>
                  <div className="text-sm text-gray-600">
                    Updated: {new Date(template.updatedAt).toLocaleDateString()}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleGenerateAgreement(template)}
                    className="bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center"
                  >
                    <FileCheck className="h-4 w-4 mr-1" />
                    Generate
                  </button>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEditTemplate(template)}
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Edit Template"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    {/* <button
                      onClick={() => handleDeleteTemplate(template.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                      title="Delete Template"
                    > */}
                    <button
                      onClick={() => openDeleteModal(template.id)} // Changed to open modal
                      className="text-gray-400 hover:text-red-600 transition-colors"
                      title="Delete Template"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Agreements Tab */}
      {activeTab === 'agreements' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agreement</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {agreements.map((agreement) => (
                  <tr key={agreement.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{agreement.templateName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{agreement.tenantName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{agreement.propertyName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(agreement.status)}`}>
                        {agreement.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{new Date(agreement.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handlePreviewAgreement(agreement)}
                          className="text-gray-400 hover:text-blue-600 transition-colors"
                          title="Preview"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handlePrintAgreement(agreement)}
                          className="text-gray-400 hover:text-green-600 transition-colors"
                          title="Print"
                        >
                          <Printer className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => templateOpenDeleteModal(agreement.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create/Edit Template Modal */}
      {showTemplateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingTemplate ? 'Edit Template' : 'Create New Template'}
              </h2>
              <button
                onClick={() => setShowTemplateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Template Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={templateForm.name}
                    onChange={(e) => setTemplateForm({ ...templateForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter template name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type <span className="text-red-500">*</span></label>
                  <select
                    value={templateForm.type}
                    onChange={(e) => setTemplateForm({ ...templateForm, type: e.target.value as AgreementTemplate['type'] })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="lease">Lease Agreement</option>
                    <option value="rental">Rental Agreement</option>
                    <option value="maintenance">Maintenance Agreement</option>
                    <option value="custom">Custom Agreement</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Agreement Content <span className="text-red-500">*</span></label>
                <textarea
                  value={templateForm.content}
                  onChange={(e) => setTemplateForm({ ...templateForm, content: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={12}
                  placeholder="Enter agreement content. Use {{PARAMETER_NAME}} for dynamic values."
                />
                <p className="mt-1 text-sm text-gray-500">
                  Use double curly braces like {"{"}{"{"} PARAMETER_NAME {"}"} {"}"} to insert dynamic parameters.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Parameters <span className="text-red-500">*</span> </h3>
                  <button
                    onClick={addParameter}
                    className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Parameter
                  </button>
                </div>

                <div className="space-y-4">
                  {templateForm.parameters.map((param, index) => (
                    <div key={param.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Parameter Name</label>
                          <input
                            type="text"
                            value={param.name}
                            onChange={(e) => updateParameter(index, { name: e.target.value.toUpperCase().replace(/\s+/g, '_') })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            placeholder="PARAMETER_NAME"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
                          <input
                            type="text"
                            value={param.label}
                            onChange={(e) => updateParameter(index, { label: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            placeholder="Display label"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                          <select
                            value={param.type}
                            onChange={(e) => updateParameter(index, { type: e.target.value as AgreementParameter['type'] })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          >
                            <option value="text">Text</option>
                            <option value="number">Number</option>
                            <option value="date">Date</option>
                            <option value="currency">Currency</option>
                            <option value="select">Select</option>
                          </select>
                        </div>
                        <div className="flex items-end">
                          <button
                            onClick={() => removeParameter(index)}
                            className="text-red-600 hover:text-red-800 p-2"
                            title="Remove Parameter"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Default Value</label>
                          <input
                            type="text"
                            value={param.defaultValue || ''}
                            onChange={(e) => updateParameter(index, { defaultValue: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            placeholder="Default value (optional)"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Placeholder</label>
                          <input
                            type="text"
                            value={param.placeholder || ''}
                            onChange={(e) => updateParameter(index, { placeholder: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            placeholder="Placeholder text"
                          />
                        </div>
                      </div>
                      {param.type === 'select' && (
                        <div className="mt-4">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Options (comma-separated)</label>
                          <input
                            type="text"
                            value={param.options?.join(', ') || ''}
                            onChange={(e) => updateParameter(index, { options: e.target.value.split(',').map(s => s.trim()) })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            placeholder="Option 1, Option 2, Option 3"
                          />
                        </div>
                      )}
                      <div className="mt-4">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={param.required}
                            onChange={(e) => updateParameter(index, { required: e.target.checked })}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">Required field</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowTemplateModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveTemplate}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {editingTemplate ? 'Update Template' : 'Create Template'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Generate Agreement Modal */}
      {showGenerateModal && selectedTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Generate Agreement</h2>
              <button
                onClick={() => setShowGenerateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-medium text-blue-900">{selectedTemplate.name}</h3>
                <p className="text-sm text-blue-700 capitalize">{selectedTemplate.type} Agreement</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tenant <span className="text-red-500">*</span></label>
                  <select
                    value={generateForm.tenantId}
                    onChange={(e) => handleTenantChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select a tenant</option>
                    {tenants.map(tenant => (
                      <option key={tenant.id} value={tenant.id}>{tenant.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Property <span className="text-red-500">*</span></label>
                  <select
                    value={generateForm.propertyId}
                    onChange={(e) => setGenerateForm({ ...generateForm, propertyId: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    disabled={!generateForm.tenantId || isLoadingProperties}
                  >
                    <option value="">{isLoadingProperties ? 'Loading...' : 'Select a property'}</option>
                    {properties.map((property: Property) => (
                      <option key={property.id} value={property.id}>{property.name}</option>
                    ))}
                  </select>
                  {generateForm.tenantId && properties.length === 0 && (
                    <p className="text-sm text-red-500 mt-1">No properties found for this tenant.</p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Agreement Parameters</h3>
                <div className="space-y-4">
                  {selectedTemplate.parameters.map((param) => (
                    <div key={param.id}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {param.label} {param.required && <span className="text-red-500">*</span>}
                      </label>
                      {param.type === 'select' ? (
                        <select
                          value={generateForm.parameters[param.name] || ''}
                          onChange={(e) =>
                            setGenerateForm({
                              ...generateForm,
                              parameters: { ...generateForm.parameters, [param.name]: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required={param.required}
                        >
                          <option value="">Select an option</option>
                          {param.options?.map(option => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={param.type === 'currency' ? 'text' : param.type}
                          value={generateForm.parameters[param.name] || ''}
                          onChange={(e) =>
                            setGenerateForm({
                              ...generateForm,
                              parameters: { ...generateForm.parameters, [param.name]: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder={param.placeholder}
                          required={param.required}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowGenerateModal(false)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveAgreement}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
                >
                  <FileCheck className="h-4 w-4 mr-2" />
                  Generate Agreement
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Agreement Modal */}
      {showPreviewModal && previewAgreement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Agreement Preview</h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handlePrintAgreement(previewAgreement)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
                >
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </button>
                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                  {previewAgreement.content}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6">
            <div className="flex items-center justify-center mb-4">
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 text-center mb-4">
              Confirm Deletion
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Are you sure you want to delete this user? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              {/* <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button> */}
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setAgreementIdToDelete(null);
                }}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              {/* <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                disabled={isLoading}
              > */}
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                disabled={isLoading}
              >
                {isLoading ? 'Deleting...' : 'OK'}
              </button>
            </div>
          </div>
        </div>
      )}
      {showTemplateDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6">
            <div className="flex items-center justify-center mb-4">
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 text-center mb-4">
              Confirm Deletion
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Are you sure you want to delete this user? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              {/* <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button> */}
              <button
                onClick={() => {
                  setShowTemplateDeleteModal(false);
                  setTemplateIdToDelete(null);
                }}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              {/* <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                disabled={isLoading}
              > */}
              <button
                onClick={templateConfirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                disabled={isLoading}
              >
                {isLoading ? 'Deleting...' : 'OK'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Agreements;
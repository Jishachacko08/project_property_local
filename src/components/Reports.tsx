import React, { useState } from 'react';
import { 
  FileText, 
  Calendar, 
  Download, 
  DollarSign,
  TrendingUp,
  Clock,
  Building,
  Users,
  Filter,
  Search,
  FileDown,
  FileSpreadsheet,
  FileType,
  File,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
  },
});

const Reports: React.FC = () => {
  const { collections, taxes, tenants, properties } = useApp();
  const [selectedReport, setSelectedReport] = useState<string>('rent-collected');
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });
  const [selectedProperty, setSelectedProperty] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedData, setGeneratedData] = useState<any>(null);
  const [showExportDropdown, setShowExportDropdown] = useState(false);

  const reportTypes = [
    {
      id: 'rent-collected',
      name: 'Rent Collected',
      description: 'View all rent payments that have been collected',
      icon: DollarSign,
      color: 'bg-green-500',
      gradient: 'from-green-400 to-green-600'
    },
    {
      id: 'rent-receivable',
      name: 'Rent Receivable',
      description: 'View outstanding rent payments and pending collections',
      icon: Clock,
      color: 'bg-orange-500',
      gradient: 'from-orange-400 to-orange-600'
    },
    {
      id: 'tax-reports',
      name: 'Tax Reports',
      description: 'View property tax payments and obligations',
      icon: FileText,
      color: 'bg-blue-500',
      gradient: 'from-blue-400 to-blue-600'
    },
    {
      id: 'property-performance',
      name: 'Property Performance',
      description: 'Analyze revenue and occupancy by property',
      icon: Building,
      color: 'bg-purple-500',
      gradient: 'from-purple-400 to-purple-600'
    },
    {
      id: 'tenant-summary',
      name: 'Tenant Summary',
      description: 'Overview of tenant payments and lease information',
      icon: Users,
      color: 'bg-indigo-500',
      gradient: 'from-indigo-400 to-indigo-600'
    },
    {
      id: 'financial-overview',
      name: 'Financial Overview',
      description: 'Comprehensive financial summary and trends',
      icon: TrendingUp,
      color: 'bg-emerald-500',
      gradient: 'from-emerald-400 to-emerald-600'
    }
  ];

  const exportFormats = [
    { id: 'pdf', name: 'Export as PDF', icon: FileDown, color: 'text-red-600' },
    { id: 'excel', name: 'Export as Excel', icon: FileSpreadsheet, color: 'text-green-600' },
    { id: 'word', name: 'Export as Word', icon: FileType, color: 'text-blue-600' },
    { id: 'txt', name: 'Export as Text', icon: File, color: 'text-gray-600' }
  ];

  // const handleGenerateReport = () => {
  //   setIsGenerating(true);
    
  //   // Simulate report generation
  //   setTimeout(() => {
  //     let data = null;
      
  //     switch (selectedReport) {
  //       case 'rent-collected':
  //         data = generateRentCollectedReport();
  //         break;
  //       case 'rent-receivable':
  //         data = generateRentReceivableReport();
  //         break;
  //       case 'tax-reports':
  //         data = generateTaxReport();
  //         break;
  //       case 'property-performance':
  //         data = generatePropertyPerformanceReport();
  //         break;
  //       case 'tenant-summary':
  //         data = generateTenantSummaryReport();
  //         break;
  //       case 'financial-overview':
  //         data = generateFinancialOverviewReport();
  //         break;
  //     }
      
  //     setGeneratedData(data);
  //     setIsGenerating(false);
  //   }, 1500);
  // };







  const handleGenerateReport = async () => {
  setIsGenerating(true);
  try {
    const response = await api.get(`/reports/${selectedReport}`, {
      params: {
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
        propertyId: selectedProperty,
      },
    });
    setGeneratedData(response.data);
  } catch (error) {
    console.error('Error generating report:', error);
  } finally {
    setIsGenerating(false);
  }
};
  // const handleExport = (format: string) => {
  //   if (!generatedData) return;
    
  //   // Simulate export functionality
  //   const fileName = `${generatedData.title.replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().split('T')[0]}`;
    
  //   switch (format) {
  //     case 'pdf':
  //       alert(`Exporting ${fileName}.pdf...`);
  //       break;
  //     case 'excel':
  //       alert(`Exporting ${fileName}.xlsx...`);
  //       break;
  //     case 'word':
  //       alert(`Exporting ${fileName}.docx...`);
  //       break;
  //     case 'txt':
  //       alert(`Exporting ${fileName}.txt...`);
  //       break;
  //   }
  //   setShowExportDropdown(false);
  // };


  const handleExport = async (format: string) => {
  if (!generatedData) return;
  try {
    const response = await api.get(`/reports/export/${selectedReport}`, {
      params: {
        format,
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
        propertyId: selectedProperty,
      },
      responseType: 'blob',
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    const fileName = `${generatedData.title.replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().split('T')[0]}.${format}`;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowExportDropdown(false);
  } catch (error) {
    console.error('Error exporting report:', error);
  }
};

  const generateRentCollectedReport = () => {
    const filteredCollections = collections.filter(c => {
      const collectionDate = c.paidDate || c.dueDate;
      const isInDateRange = (!dateRange.startDate || collectionDate >= new Date(dateRange.startDate)) &&
                           (!dateRange.endDate || collectionDate <= new Date(dateRange.endDate));
      const isSelectedProperty = !selectedProperty || c.propertyId === selectedProperty;
      return c.status === 'paid' && isInDateRange && isSelectedProperty;
    });

    const totalCollected = filteredCollections.reduce((sum, c) => sum + c.amount, 0);
    
    return {
      title: 'Rent Collected Report',
      summary: {
        totalAmount: totalCollected,
        totalTransactions: filteredCollections.length,
        averagePayment: filteredCollections.length > 0 ? totalCollected / filteredCollections.length : 0
      },
      data: filteredCollections.map(c => ({
        ...c,
        tenantName: tenants.find(t => t.id === c.tenantId)?.name || 'Unknown',
        propertyName: properties.find(p => p.id === c.propertyId)?.name || 'Unknown'
      }))
    };
  };

  const generateRentReceivableReport = () => {
    const filteredCollections = collections.filter(c => {
      const isInDateRange = (!dateRange.startDate || c.dueDate >= new Date(dateRange.startDate)) &&
                           (!dateRange.endDate || c.dueDate <= new Date(dateRange.endDate));
      const isSelectedProperty = !selectedProperty || c.propertyId === selectedProperty;
      return (c.status === 'pending' || c.status === 'overdue') && isInDateRange && isSelectedProperty;
    });

    const totalReceivable = filteredCollections.reduce((sum, c) => sum + c.amount, 0);
    
    return {
      title: 'Rent Receivable Report',
      summary: {
        totalAmount: totalReceivable,
        totalTransactions: filteredCollections.length,
        overdueAmount: filteredCollections.filter(c => c.status === 'overdue').reduce((sum, c) => sum + c.amount, 0)
      },
      data: filteredCollections.map(c => ({
        ...c,
        tenantName: tenants.find(t => t.id === c.tenantId)?.name || 'Unknown',
        propertyName: properties.find(p => p.id === c.propertyId)?.name || 'Unknown'
      }))
    };
  };

  const generateTaxReport = () => {
    const filteredTaxes = taxes.filter(t => {
      const taxDate = t.paidDate || t.dueDate;
      const isInDateRange = (!dateRange.startDate || taxDate >= new Date(dateRange.startDate)) &&
                           (!dateRange.endDate || taxDate <= new Date(dateRange.endDate));
      const isSelectedProperty = !selectedProperty || t.propertyId === selectedProperty;
      return isInDateRange && isSelectedProperty;
    });

    const totalTaxes = filteredTaxes.reduce((sum, t) => sum + t.amount, 0);
    const paidTaxes = filteredTaxes.filter(t => t.status === 'paid').reduce((sum, t) => sum + t.amount, 0);
    
    return {
      title: 'Tax Report',
      summary: {
        totalAmount: totalTaxes,
        paidAmount: paidTaxes,
        pendingAmount: totalTaxes - paidTaxes
      },
      data: filteredTaxes.map(t => ({
        ...t,
        propertyName: properties.find(p => p.id === t.propertyId)?.name || 'Unknown'
      }))
    };
  };

  const generatePropertyPerformanceReport = () => {
    const propertyData = properties.map(property => {
      const propertyCollections = collections.filter(c => c.propertyId === property.id);
      const totalRevenue = propertyCollections.filter(c => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0);
      const pendingRevenue = propertyCollections.filter(c => c.status === 'pending').reduce((sum, c) => sum + c.amount, 0);
      const propertyTenants = tenants.filter(t => t.propertyId === property.id);
      
      return {
        property,
        totalRevenue,
        pendingRevenue,
        tenantCount: propertyTenants.length,
        occupancyRate: propertyTenants.length > 0 ? 100 : 0
      };
    });

    return {
      title: 'Property Performance Report',
      summary: {
        totalProperties: properties.length,
        totalRevenue: propertyData.reduce((sum, p) => sum + p.totalRevenue, 0),
        averageOccupancy: propertyData.reduce((sum, p) => sum + p.occupancyRate, 0) / properties.length
      },
      data: propertyData
    };
  };

  const generateTenantSummaryReport = () => {
    const tenantData = tenants.map(tenant => {
      const tenantCollections = collections.filter(c => c.tenantId === tenant.id);
      const totalPaid = tenantCollections.filter(c => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0);
      const totalPending = tenantCollections.filter(c => c.status === 'pending').reduce((sum, c) => sum + c.amount, 0);
      const totalOverdue = tenantCollections.filter(c => c.status === 'overdue').reduce((sum, c) => sum + c.amount, 0);
      
      return {
        tenant,
        propertyName: properties.find(p => p.id === tenant.propertyId)?.name || 'Unknown',
        totalPaid,
        totalPending,
        totalOverdue,
        paymentCount: tenantCollections.length
      };
    });

    return {
      title: 'Tenant Summary Report',
      summary: {
        totalTenants: tenants.length,
        activeTenants: tenants.filter(t => t.status === 'active').length,
        totalCollected: tenantData.reduce((sum, t) => sum + t.totalPaid, 0)
      },
      data: tenantData
    };
  };

  const generateFinancialOverviewReport = () => {
    const totalRevenue = collections.filter(c => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0);
    const totalPending = collections.filter(c => c.status === 'pending').reduce((sum, c) => sum + c.amount, 0);
    const totalOverdue = collections.filter(c => c.status === 'overdue').reduce((sum, c) => sum + c.amount, 0);
    const totalTaxes = taxes.reduce((sum, t) => sum + t.amount, 0);
    const paidTaxes = taxes.filter(t => t.status === 'paid').reduce((sum, t) => sum + t.amount, 0);

    return {
      title: 'Financial Overview Report',
      summary: {
        totalRevenue,
        totalPending,
        totalOverdue,
        totalTaxes,
        paidTaxes,
        netIncome: totalRevenue - paidTaxes
      },
      data: {
        monthlyBreakdown: [], // Could be implemented with more detailed data
        propertyBreakdown: properties.map(p => ({
          property: p,
          revenue: collections.filter(c => c.propertyId === p.id && c.status === 'paid').reduce((sum, c) => sum + c.amount, 0)
        }))
      }
    };
  };

  const selectedReportType = reportTypes.find(r => r.id === selectedReport);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="mt-2 text-gray-600">Generate comprehensive reports for your rental properties</p>
      </div>

      {/* Report Types - Horizontal List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
          <FileText className="h-5 w-5 mr-2" />
          Select Report Type
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <button
                key={report.id}
                onClick={() => {
                  setSelectedReport(report.id);
                  setGeneratedData(null);
                }}
                className={`text-left p-4 rounded-xl transition-all duration-200 border-2 ${
                  selectedReport === report.id
                    ? `bg-gradient-to-r ${report.gradient} text-white shadow-lg transform scale-105 border-transparent`
                    : 'hover:bg-gray-50 border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center mb-3">
                  <div className={`${selectedReport === report.id ? 'bg-white bg-opacity-20' : report.color} rounded-lg p-2 mr-3`}>
                    <Icon className={`h-5 w-5 ${selectedReport === report.id ? 'text-white' : 'text-white'}`} />
                  </div>
                  <div className={`text-lg font-semibold ${
                    selectedReport === report.id ? 'text-white' : 'text-gray-900'
                  }`}>
                    {report.name}
                  </div>
                </div>
                <div className={`text-sm ${
                  selectedReport === report.id ? 'text-white text-opacity-90' : 'text-gray-600'
                }`}>
                  {report.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Report Details */}
      {selectedReportType && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center mb-6">
            <div className={`bg-gradient-to-r ${selectedReportType.gradient} rounded-lg p-3 mr-4`}>
              <selectedReportType.icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{selectedReportType.name}</h2>
              <p className="text-gray-600">{selectedReportType.description}</p>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-6 mb-6 border border-blue-100">
            <h3 className="text-sm font-medium text-gray-900 mb-4 flex items-center">
              <Filter className="h-4 w-4 mr-2" />
              Report Filters
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={dateRange.startDate}
                    onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={dateRange.endDate}
                    onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property (Optional)</label>
                <select
                  value={selectedProperty}
                  onChange={(e) => setSelectedProperty(e.target.value)}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                >
                  <option value="">All Properties</option>
                  {properties.map(property => (
                    <option key={property.id} value={property.id}>{property.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="flex justify-center mb-6">
            <button
              onClick={handleGenerateReport}
              disabled={isGenerating}
              className={`bg-gradient-to-r ${selectedReportType.gradient} text-white px-8 py-4 rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center transform hover:scale-105`}
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Generating Report...
                </>
              ) : (
                <>
                  <FileText className="h-5 w-5 mr-3" />
                  Generate {selectedReportType.name}
                </>
              )}
            </button>
          </div>

          {/* Generated Report */}
          {generatedData && (
            <div className="border-t pt-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">{generatedData.title}</h3>
                <div className="relative">
                  <button
                    onClick={() => setShowExportDropdown(!showExportDropdown)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </button>
                  
                  {showExportDropdown && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                      <div className="py-1">
                        {exportFormats.map((format) => {
                          const Icon = format.icon;
                          return (
                            <button
                              key={format.id}
                              onClick={() => handleExport(format.id)}
                              className={`w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center ${format.color}`}
                            >
                              <Icon className="h-4 w-4 mr-3" />
                              {format.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {Object.entries(generatedData.summary).map(([key, value]) => (
                  <div key={key} className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-200 shadow-sm">
                    <div className="text-sm text-gray-600 capitalize mb-2">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {typeof value === 'number' && key.includes('Amount') ? 
                        `$${value.toLocaleString()}` : 
                        typeof value === 'number' && key.includes('Rate') ?
                        `${value.toFixed(1)}%` :
                        value?.toLocaleString()
                      }
                    </div>
                  </div>
                ))}
              </div>

              {/* Data Table */}
              {Array.isArray(generatedData.data) && generatedData.data.length > 0 && (
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gradient-to-r from-gray-50 to-blue-50">
                        <tr>
                          {Object.keys(generatedData.data[0]).slice(0, 6).map((key) => (
                            <th key={key} className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {generatedData.data.slice(0, 10).map((row: any, index: number) => (
                          <tr key={index} className="hover:bg-gray-50 transition-colors">
                            {Object.values(row).slice(0, 6).map((value: any, cellIndex: number) => (
                              <td key={cellIndex} className="px-6 py-4 text-sm text-gray-900">
                                {typeof value === 'object' && value?.toLocaleDateString ? 
                                  value.toLocaleDateString() :
                                  typeof value === 'number' && cellIndex > 0 ?
                                  `$${value.toLocaleString()}` :
                                  String(value)
                                }
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Click outside to close dropdown */}
      {showExportDropdown && (
        <div 
          className="fixed inset-0 z-5" 
          onClick={() => setShowExportDropdown(false)}
        />
      )}
    </div>
  );
};

export default Reports;
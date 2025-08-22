import React, { useState } from 'react';
import { 
  Building, 
  Users, 
  DollarSign, 
  FileText, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Bell,
  Send,
  Calendar,
  Filter,
  CreditCard
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Dashboard: React.FC = () => {
  const { properties, tenants, collections, taxes, updateCollection, addCollection, currency, fo } = useApp();
  const [selectedMonth, setSelectedMonth] = useState<string>(new Date().toISOString().slice(0, 7));
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<any>(null);
  const [paymentData, setPaymentData] = useState({
    amount: '',
    method: 'neft' as 'cash' | 'check' | 'neft' | 'rtgs',
    notes: ''
  });

  // Filter data by selected month
  const selectedDate = new Date(selectedMonth);
  const startOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  const endOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);

  const monthlyCollections = collections.filter(c => {
    const dueDate = new Date(c.dueDate);
    return dueDate >= startOfMonth && dueDate <= endOfMonth;
  });

  const totalProperties = properties.length;
  const occupiedProperties = properties.filter(p => p.status === 'occupied').length;
  const activeTenants = tenants.filter(t => t.status === 'active').length;
  
  const totalRent = monthlyCollections.reduce((sum, c) => sum + c.amount, 0);
  const paidRent = monthlyCollections.filter(c => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0);
  const overdueRent = monthlyCollections.filter(c => c.status === 'overdue').reduce((sum, c) => sum + c.amount, 0);
  
  const pendingTaxes = taxes.filter(t => t.status === 'pending').reduce((sum, t) => sum + t.amount, 0);

  // Get rent due this week and overdue
  const today = new Date();
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  
  const rentDueThisWeek = monthlyCollections.filter(c => {
    const dueDate = new Date(c.dueDate);
    return dueDate >= today && dueDate <= nextWeek && c.status === 'pending';
  });

  const overdueCollections = monthlyCollections.filter(c => c.status === 'overdue');

  const getTenantName = (tenantId: string) => {
    const tenant = tenants.find(t => t.id === tenantId);
    return tenant?.name || 'Unknown Tenant';
  };

  const getPropertyName = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId);
    return property?.name || 'Unknown Property';
  };

  const handleSendReminder = (collectionId: string) => {
    // In a real app, this would send an actual reminder
    alert('Reminder sent successfully!');
  };

  const handleReceivePayment = (collection: any) => {
    setSelectedCollection(collection);
    setPaymentData({
      amount: collection.amount.toString(),
      method: 'neft',
      notes: ''
    });
    setShowPaymentModal(true);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (selectedCollection) {
    updateCollection(selectedCollection.id, {
      tenantId: selectedCollection.tenantId, // Include existing tenantId
      propertyId: selectedCollection.propertyId, // Include existing propertyId
      amount: paymentData.amount || selectedCollection.amount, // Use new amount or existing amount
      dueDate: selectedCollection.dueDate, // Include existing dueDate
      status: 'paid',
      paidDate: new Date(),
      method: paymentData.method,
      notes: paymentData.notes
    });
    setShowPaymentModal(false);
    setSelectedCollection(null);
    setPaymentData({ amount: '', method: 'neft', notes: '' });
  }
};

  const stats = [
    {
      name: 'Total Properties',
      value: totalProperties,
      changeType: 'positive',
      icon: Building,
      color: 'bg-blue-500'
    },
    {
      name: 'Active Tenants',
      value: activeTenants,
      changeType: 'positive',
      icon: Users,
      color: 'bg-emerald-500'
    },
    // {
    //   name: 'Monthly Revenue',
    //   value: `$${paidRent.toLocaleString()}`,
    //   change: '+12.3%',
    //   changeType: 'positive',
    //   icon: DollarSign,
    //   color: 'bg-green-500'
    // },
    // {
    //   name: 'Pending Taxes',
    //   value: `$${pendingTaxes.toLocaleString()}`,
    //   change: 'Due Soon',
    //   changeType: 'negative',
    //   icon: FileText,
    //   color: 'bg-orange-500'
    // }
    {
    name: 'Monthly Revenue',
    value: `${currency?.symbol || '$'}${paidRent.toLocaleString()}`,
    changeType: 'positive',
    icon: DollarSign,
    color: 'bg-green-500'
  },
  {
    name: 'Pending Taxes',
    value: `${currency?.symbol || '$'}${pendingTaxes.toLocaleString()}`,
    // change: 'Due Soon',
    changeType: 'negative',
    icon: FileText,
    color: 'bg-orange-500'
  }
  ];

  const recentCollections = monthlyCollections.slice(-5).reverse();

  return (
    <div className="space-y-8">
      {/* Header with Month Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">Welcome back! Here's what's happening with your properties.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <label className="text-sm font-medium text-gray-700">Filter by Month:</label>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-200">
              <div className="p-6">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 ${stat.color} rounded-lg p-3`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="text-sm font-medium text-gray-500">{stat.name}</div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  </div>
                </div>
                {/* <div className="mt-4">
                  <div className={`inline-flex items-center text-sm ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    {stat.changeType === 'positive' ? (
                      <TrendingUp className="h-4 w-4 mr-1" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 mr-1" />
                    )}
                    {stat.change}
                  </div>
                </div> */}
              </div>
            </div>
          );
        })}
      </div>

      {/* Rent Due and Overdue Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Rent Due This Week */}
        <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b bg-orange-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-orange-600 mr-2" />
                <h3 className="text-lg font-semibold text-orange-900">Rent Due This Week</h3>
              </div>
              <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {rentDueThisWeek.length}
              </span>
            </div>
          </div>
          <div className="p-6">
            {rentDueThisWeek.length > 0 ? (
              <div className="space-y-4">
                {rentDueThisWeek.map((collection) => (
                  <div key={collection.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{getTenantName(collection.tenantId)}</div>
                      <div className="text-sm text-gray-600">{getPropertyName(collection.propertyId)}</div>
                      <div className="text-sm text-orange-600">Due: {collection.dueDate.toLocaleDateString()}</div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <div className="text-lg font-semibold text-orange-900">${collection.amount.toLocaleString()}</div>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <button
                          onClick={() => handleReceivePayment(collection)}
                          className="bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors flex items-center text-sm"
                          title="Receive Payment"
                        >
                          <CreditCard className="h-4 w-4 mr-1" />
                          Pay
                        </button>
                        <button
                          onClick={() => handleSendReminder(collection.id)}
                          className="bg-orange-600 text-white px-3 py-1.5 rounded-lg hover:bg-orange-700 transition-colors flex items-center text-sm"
                          title="Send Reminder"
                        >
                          <Send className="h-4 w-4 mr-1" />
                          Remind
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No rent due this week</p>
              </div>
            )}
          </div>
        </div>

        {/* Overdue Payments */}
        <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b bg-red-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                <h3 className="text-lg font-semibold text-red-900">Overdue Payments</h3>
              </div>
              <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {overdueCollections.length}
              </span>
            </div>
          </div>
          <div className="p-6">
            {overdueCollections.length > 0 ? (
              <div className="space-y-4">
                {overdueCollections.map((collection) => (
                  <div key={collection.id} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{getTenantName(collection.tenantId)}</div>
                      <div className="text-sm text-gray-600">{getPropertyName(collection.propertyId)}</div>
                      <div className="text-sm text-red-600">Due: {collection.dueDate.toLocaleDateString()}</div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <div className="text-lg font-semibold text-red-900">${collection.amount.toLocaleString()}</div>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <button
                          onClick={() => handleReceivePayment(collection)}
                          className="bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors flex items-center text-sm"
                          title="Receive Payment"
                        >
                          <CreditCard className="h-4 w-4 mr-1" />
                          Pay
                        </button>
                        <button
                          onClick={() => handleSendReminder(collection.id)}
                          className="bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition-colors flex items-center text-sm"
                          title="Send Urgent Reminder"
                        >
                          <Bell className="h-4 w-4 mr-1" />
                          Urgent
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <p className="text-gray-600">No overdue payments</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Property Status */}
        <div className="bg-white shadow-sm rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-emerald-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-600">Occupied</span>
              </div>
              <div className="text-sm font-medium text-gray-900">{occupiedProperties}</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-600">Available</span>
              </div>
              <div className="text-sm font-medium text-gray-900">{totalProperties - occupiedProperties}</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-600">Maintenance</span>
              </div>
              <div className="text-sm font-medium text-gray-900">0</div>
            </div>
          </div>
        </div>

        {/* Recent Collections */}
        <div className="bg-white shadow-sm rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Collections</h3>
          <div className="space-y-4">
            {recentCollections.map((collection) => {
              const tenant = tenants.find(t => t.id === collection.tenantId);
              return (
                <div key={collection.id} className="flex items-center justify-between">
                  <div className="flex items-center">
                    {collection.status === 'paid' ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    ) : collection.status === 'overdue' ? (
                      <AlertTriangle className="h-5 w-5 text-red-500 mr-3" />
                    ) : (
                      <Clock className="h-5 w-5 text-orange-500 mr-3" />
                    )}
                    <div>
                      <div className="text-sm font-medium text-gray-900">{tenant?.name}</div>
                      <div className="text-xs text-gray-500">
                        Due: {collection.dueDate.toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-900">
                    ${collection.amount.toLocaleString()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedCollection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Receive Payment</h2>
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">Tenant: {getTenantName(selectedCollection.tenantId)}</div>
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

export default Dashboard;
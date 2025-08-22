import React from 'react';
import { 
  DollarSign, 
  Calendar, 
  AlertTriangle, 
  Clock, 
  CheckCircle,
  CreditCard,
  Send
} from 'lucide-react';
import { useApp, Tenant } from '../contexts/AppContext';

interface TenantDueCardProps {
  tenant: Tenant;
  onReceivePayment?: (collection: any) => void; // Updated to expect collection object
  onSendReminder?: (collectionId: string) => void;
}

const TenantDueCard: React.FC<TenantDueCardProps> = ({ 
  tenant, 
  onReceivePayment, 
  onSendReminder 
}) => {
  const { collections, properties, units } = useApp();

  const tenantCollections = collections.filter(c => c.tenantId === tenant.id);
  const totalPaid = tenantCollections.filter(c => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0);
  const totalPending = tenantCollections.filter(c => c.status === 'pending').reduce((sum, c) => sum + c.amount, 0);
  const totalOverdue = tenantCollections.filter(c => c.status === 'overdue').reduce((sum, c) => sum + c.amount, 0);
  
  const nextDuePayment = tenantCollections
    .filter(c => c.status === 'pending')
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())[0];
  
  const overduePayments = tenantCollections.filter(c => c.status === 'overdue');
  
  const property = properties.find(p => p.id === tenant.propertyId);
  const unit = units.find(u => u.id === tenant.unitId);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return CheckCircle;
      case 'overdue': return AlertTriangle;
      case 'pending': return Clock;
      default: return Clock;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-600';
      case 'overdue': return 'text-red-600';
      case 'pending': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  const getDaysUntilDue = (dueDate: Date) => {
    const today = new Date();
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDaysOverdue = (dueDate: Date) => {
    const today = new Date();
    const diffTime = today.getTime() - dueDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <img
            src={tenant.avatar}
            alt={tenant.name}
            className="h-12 w-12 rounded-full object-cover mr-4"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{tenant.name}</h3>
            <div className="text-sm text-gray-600">
              {property?.name}
              {unit && ` - Unit ${unit.unitNumber}`}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Monthly Rent</div>
          <div className="text-lg font-semibold text-gray-900">${tenant.rentAmount.toLocaleString()}</div>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-sm text-green-600 font-medium">Paid</div>
          <div className="text-lg font-bold text-green-700">${totalPaid.toLocaleString()}</div>
        </div>
        <div className="text-center p-3 bg-orange-50 rounded-lg">
          <div className="text-sm text-orange-600 font-medium">Pending</div>
          <div className="text-lg font-bold text-orange-700">${totalPending.toLocaleString()}</div>
        </div>
        <div className="text-center p-3 bg-red-50 rounded-lg">
          <div className="text-sm text-red-600 font-medium">Overdue</div>
          <div className="text-lg font-bold text-red-700">${totalOverdue.toLocaleString()}</div>
        </div>
      </div>

      {/* Overdue Payments Alert */}
      {overduePayments.length > 0 && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center mb-2">
            <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
            <span className="text-sm font-medium text-red-800">
              {overduePayments.length} Overdue Payment{overduePayments.length > 1 ? 's' : ''}
            </span>
          </div>
          {overduePayments.slice(0, 2).map((payment) => (
            <div key={payment.id} className="flex items-center justify-between text-sm">
              <span className="text-red-700">
                ${payment.amount.toLocaleString()} - {getDaysOverdue(payment.dueDate)} days overdue
              </span>
              <div className="flex space-x-2">
                {onReceivePayment && (
                  <button
                    onClick={() => onReceivePayment(payment)} // Pass full payment object
                    className="text-green-600 hover:text-green-800 text-xs"
                  >
                    <CreditCard className="h-4 w-4" />
                  </button>
                )}
                {onSendReminder && (
                  <button
                    onClick={() => onSendReminder(payment.id)}
                    className="text-red-600 hover:text-red-800 text-xs"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Next Due Payment */}
      {nextDuePayment && (
        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center mb-1">
                <Calendar className="h-4 w-4 text-blue-600 mr-2" />
                <span className="text-sm font-medium text-blue-800">Next Payment Due</span>
              </div>
              <div className="text-sm text-blue-700">
                ${nextDuePayment.amount.toLocaleString()} due {nextDuePayment.dueDate.toLocaleDateString()}
              </div>
              <div className="text-xs text-blue-600">
                {getDaysUntilDue(nextDuePayment.dueDate) > 0 
                  ? `${getDaysUntilDue(nextDuePayment.dueDate)} days remaining`
                  : 'Due today'
                }
              </div>
            </div>
            <div className="flex space-x-2">
              {onReceivePayment && (
                <button
                  onClick={() => onReceivePayment(nextDuePayment)} // Fix: Pass full nextDuePayment object
                  className="bg-green-600 text-white px-3 py-1.5 rounded text-xs hover:bg-green-700 transition-colors flex items-center"
                >
                  <CreditCard className="h-3 w-3 mr-1" />
                  Pay
                </button>
              )}
              {onSendReminder && (
                <button
                  onClick={() => onSendReminder(nextDuePayment.id)}
                  className="bg-blue-600 text-white px-3 py-1.5 rounded text-xs hover:bg-blue-700 transition-colors flex items-center"
                >
                  <Send className="h-3 w-3 mr-1" />
                  Remind
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Recent Payment History */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Recent Payments</h4>
        <div className="space-y-2">
          {tenantCollections.slice(-3).reverse().map((collection) => {
            const StatusIcon = getStatusIcon(collection.status);
            return (
              <div key={collection.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <StatusIcon className={`h-4 w-4 mr-2 ${getStatusColor(collection.status)}`} />
                  <span className="text-gray-700">
                    ${collection.amount.toLocaleString()}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-gray-600">
                    {collection.status === 'paid' && collection.paidDate
                      ? collection.paidDate.toLocaleDateString()
                      : collection.dueDate.toLocaleDateString()
                    }
                  </div>
                  <span className={`text-xs capitalize ${getStatusColor(collection.status)}`}>
                    {collection.status}
                  </span>
                </div>
              </div>
            );
          })}
          {tenantCollections.length === 0 && (
            <div className="text-sm text-gray-500 text-center py-4">
              No payment records found
            </div>
          )}
        </div>
      </div>

      {/* Total Amount Due */}
      {(totalPending + totalOverdue) > 0 && (
        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">Total Amount Due</span>
            <span className={`text-lg font-bold ${
              totalOverdue > 0 ? 'text-red-600' : 'text-orange-600'
            }`}>
              ${(totalPending + totalOverdue).toLocaleString()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TenantDueCard;
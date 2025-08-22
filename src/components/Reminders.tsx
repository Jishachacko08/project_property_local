// ===== FRONTEND: Reminders.tsx =====
import React, { useState, useEffect } from 'react';
import {
  Bell,
  AlertTriangle,
  Clock,
  Calendar,
  User,
  Building,
} from 'lucide-react';
import axios from 'axios';
import { useApp } from '../contexts/AppContext';
import { toast } from 'react-toastify';


const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
});

const Reminders: React.FC = () => {
  const [collections, setCollections] = useState([]);
  const [taxes, setTaxes] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [properties, setProperties] = useState([]);
  const { updateTax } = useApp();


  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    const fetchReminders = async () => {
      try {
        const res = await api.get('/reminders');
        setCollections(res.data.collections);
        setTaxes(res.data.taxes);
        setTenants(res.data.tenants);
        setProperties(res.data.properties);
      } catch (err) {
        console.error('Error fetching reminders:', err);
      }
    };
    fetchReminders();
  }, []);

  const getTenantName = (tenantId: number) => {
    const tenant = tenants.find((t: any) => t.id === tenantId);
    return tenant?.name || 'Unknown Tenant';
  };

  const getPropertyName = (propertyId: number) => {
    const property = properties.find((p: any) => p.id === propertyId);
    return property?.name || 'Unknown Property';
  };


  const isPending = (status: any) =>
    status === 'pending' || status === 0 || status === '0';

  const upcomingCollections = collections.filter((c: any) => {
    const today = new Date();
    const dueDate = new Date(c.dueDate);
    const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
    return (
    diffDays <= 7 &&
    diffDays >= 0 &&
    isPending(c.status) &&
    c.reminder_sent !== 1 
  );
  });

  const upcomingTaxes = taxes.filter((t: any) => {
    const today = new Date();
    const dueDate = new Date(t.dueDate);
    const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
    return diffDays <= 30 && diffDays > 0 && isPending(t.status);
  });

  const overdueTaxes = taxes.filter((t: any) => {
    const today = new Date();
    const dueDate = new Date(t.dueDate);
    return dueDate < today && isPending(t.status);
  });

 const overdueCollections = collections.filter((c: any) => {
  return (
    (c.status === 'overdue' || c.status === 2 || c.status === '2') &&
    c.reminder_sent !== 1 
  );
});

  const removeCollectionById = (id: number) => {
  setCollections((prev) => prev.filter((item: any) => item.id !== id));
};
const removeTaxById = (id: number) => {
  setTaxes((prev) => prev.filter((t: any) => t.id !== id));
};

  return (
    <div className="space-y-8 p-6">
      <h1 className="text-3xl font-bold text-gray-900">Reminders</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard title="Overdue Rent" count={overdueCollections.length} icon={<AlertTriangle />} color="red" />
        <SummaryCard title="Due This Week" count={upcomingCollections.length} icon={<Clock />} color="orange" />
        <SummaryCard title="Overdue Taxes" count={overdueTaxes.length} icon={<AlertTriangle />} color="red" />
        <SummaryCard title="Taxes Due Soon" count={upcomingTaxes.length} icon={<Calendar />} color="yellow" />
      </div>

      {/* Detailed Lists */}
      <ReminderList title="Overdue Rent Payments" items={overdueCollections} getName={getTenantName} getProperty={getPropertyName} icon={User} color="red" type="collection" removeCollection={removeCollectionById}/>
      <ReminderList title="Rent Due This Week" items={upcomingCollections} getName={getTenantName} getProperty={getPropertyName} icon={User} color="orange" type="collection" removeCollection={removeCollectionById} />
      <ReminderList title="Overdue Taxes" items={overdueTaxes} getName={(id) => ''} getProperty={getPropertyName} icon={Building} color="red" type="tax" updateTax={updateTax}   removeTax={removeTaxById} />
      <ReminderList title="Taxes Due Soon" items={upcomingTaxes} getName={(id) => ''} getProperty={getPropertyName} icon={Building} color="yellow" type="tax" updateTax={updateTax}   removeTax={removeTaxById} />

      {overdueCollections.length === 0 && upcomingCollections.length === 0 && overdueTaxes.length === 0 && upcomingTaxes.length === 0 && (
        <div className="text-center py-12">
          <Bell className="h-12 w-12 mx-auto text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-700">All Clear!</h3>
          <p className="text-gray-500">No pending reminders.</p>
        </div>
      )}
    </div>
  );
};

const SummaryCard = ({ title, count, icon, color }: any) => (
  <div className="bg-white border rounded-xl p-6 shadow-sm">
    <div className="flex items-center">
      <div className={`bg-${color}-500 p-3 rounded-lg text-white`}>{icon}</div>
      <div className="ml-4">
        <div className="text-sm text-gray-500">{title}</div>
        <div className="text-2xl font-bold text-gray-900">{count}</div>
      </div>
    </div>
  </div>
);

const ReminderList = ({ title, items, getName, getProperty, icon: Icon, color, type, updateTax, removeCollection, removeTax  }: any) => {
  if (!items.length) return null;
  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      <div className={`px-6 py-4 border-b bg-${color}-50`}>
        <div className="flex items-center">
          <Icon className={`h-5 w-5 text-${color}-600 mr-2`} />
          <h2 className={`text-lg font-semibold text-${color}-900`}>{title}</h2>
        </div>
      </div>
      <div className="p-6 space-y-4">
        {items.map((item: any) => (
          <div key={item.id} className={`flex items-center justify-between p-4 bg-${color}-50 rounded-lg border border-${color}-200`}>
            <div className="flex items-center">
              <div className={`bg-${color}-100 rounded-lg p-2 mr-4`}>
                <Icon className={`h-5 w-5 text-${color}-600`} />
              </div>
              <div>
                <div className="font-medium text-gray-900">{type === 'collection' ? getName(item.tenantId) : item.description}</div>
                <div className="text-sm text-gray-600">{getProperty(item.propertyId)}</div>
                <div className={`text-sm text-${color}-600`}>Due: {new Date(item.dueDate).toLocaleDateString()}</div>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-lg font-semibold text-${color}-900`}>${item.amount.toLocaleString()}</div>
              {type === 'collection' ? (
               
                <button
                  className={`text-sm text-${color}-600 hover:text-${color}-800 font-medium`}
                  onClick={async () => {
                  try {
                    const token = localStorage.getItem('token');
                    await api.post(`/send-reminder/${item.tenantId}`, {
                      collection_id: item.id,
                    }, {
                      headers: {
                        Authorization: `Bearer ${token}`,
                      },
                    });
                     toast.success('Reminder email sent successfully');
                     if (removeCollection) removeCollection(item.id);
                  } catch (error) {
                    console.error('Failed to send reminder:', error);
                    toast.error('Failed to send reminder');
                  }
                }}


                >
                  Send Reminder
                </button>
              ) : (
                <button
                  className={`text-sm text-${color}-600 hover:text-${color}-800 font-medium`}
                  onClick={async () => {
                    try {
                      await updateTax(item.id, {
                        status: 'paid',
                        paidDate: new Date(),
                      });
                  if (removeTax) removeTax(item.id);
                    } catch (err) {
                      console.error('Failed to mark as paid', err);
                    }
                  }}
                >
                  Mark as Paid
                </button>
              )}

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reminders;
// import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { useMemo } from 'react';


// export interface Property {
//   id: string;
//   name: string;
//   address: string;
//   type: 'apartment' | 'house' | 'commercial';
//   rent: number;
//   status: 'available' | 'occupied' | 'maintenance';
//   image?: string | File;
//   createdAt: Date;
// }

// export interface Unit {
//   id: string;
//   propertyId: string;
//   unitNumber: string;
//   type: 'studio' | '1br' | '2br' | '3br' | '4br' | 'commercial';
//   rent: number;
//   size: number; // square feet
//   status: 'available' | 'occupied' | 'maintenance';
//   description?: string;
//   amenities: string[];
//   createdAt: Date;
// }

// export interface Tenant {
//   id: string;
//   name: string;
//   email: string;
//   phone: string;
//   propertyId: string;
//   // unitId?: string;
//   unitIds: string[];
//   rentAmount: number;
//   moveInDate: Date;
//   leaseEndDate: Date;
//   status: 'active' | 'inactive';
//   avatar?: string;
// }

// export interface User {
//   id: string;
//   name: string;
//   email: string;
//   username?: string;
//   role: 'admin' | 'user' | 'property_manager';
//   createdAt: Date;
//   // avatar?: string;
//   avatar?: string | File;
// }

// export interface Collection {
//   id: string;
//   tenantId: string;
//   propertyId: string;
//   unitId?: string;
//   agreementId?: string; // Add agreementId
//   amount: number;
//   dueDate: Date;
//   paidDate?: Date;
//   status: 'pending' | 'paid' | 'overdue';
//   method?: 'cash' | 'check' | 'neft' | 'rtgs';
//   notes?: string;
// }

// export interface Tax {
//   id: string;
//   propertyId: string;
//   type: 'property' | 'income' | 'other';
//   amount: number;
//   dueDate: Date;
//   paidDate?: Date;
//   status: 'pending' | 'paid' | 'overdue';
//   description: string;
//   paymentMode?: 'cash' | 'check' | 'neft' | 'rtgs';
// }

// interface AppContextType {
//   properties: Property[];
//   units: Unit[];
//   tenants: Tenant[];
//   users: User[];
//   collections: Collection[];
//   taxes: Tax[];
//   addProperty: (property: Omit<Property, 'id' | 'createdAt'>) => void;
//   addUnit: (unit: Omit<Unit, 'id' | 'createdAt'>) => void;
//   addTenant: (tenant: Omit<Tenant, 'id'>) => void;
//   addUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
//   addTax: (tax: Omit<Tax, 'id'>) => void;
//   updateTax: (id: string, updates: Partial<Tax>) => void;
//   updateTenant: (id: string, updates: Partial<Tenant>) => void;
//   updateProperty: (id: string, updates: Partial<Property>) => void;
//   updateUnit: (id: string, updates: Partial<Unit>) => void;
//   deleteTenant: (id: string) => void;
//   deleteUnit: (id: string) => void;
//   deleteProperty: (id: string) => Promise<void>;
//   isLoading: boolean;
//   getUnitsByProperty: (propertyId: string) => Promise<Unit[]>;
//   addCollection: (collection: Omit<Collection, 'id'>) => Promise<void>;
//   updateCollection: (id: string, updates: Partial<Collection>) => Promise<void>;
//   deleteCollection: (id: string) => Promise<void>;
//   deleteTax: (id: string) => Promise<void>
// }



// const AppContext = createContext<AppContextType | undefined>(undefined);

// export const useApp = () => {
//   const context = useContext(AppContext);
//   if (context === undefined) {
//     throw new Error('useApp must be used within an AppProvider');
//   }
//   return context;
// };

// interface AppProviderProps {
//   children: ReactNode;
// }

// export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
//   const [properties, setProperties] = useState<Property[]>([]);
//   const [isLoading, setIsLoading] = useState(true);

//   const [units, setUnits] = useState<Unit[]>([]);

//   const [tenants, setTenants] = useState<Tenant[]>([]);

//   const [users, setUsers] = useState<User[]>([]);


//   const [collections, setCollections] = useState<Collection[]>([]);


//   const [taxes, setTaxes] = useState<Tax[]>([]);


//   // Initialize axios instance
//   const api = axios.create({
//     baseURL: 'http://127.0.0.1:8000/api',
//   });
//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (!token) return;

//     api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

//     const fetchProperties = async () => {
//       setIsLoading(true);
//       try {
//         const response = await api.get('/properties');
//         setProperties(
//           response.data.map((prop: any) => ({
//             id: prop.id.toString(),
//             name: prop.name,
//             address: prop.address,
//             type: prop.type,
//             rent: prop.rent,
//             status: prop.status,
//             image: prop.image || '',
//             createdAt: new Date(prop.created_at),
//           }))
//         );

//       } catch (error: any) {
//         toast.error(error.response?.data?.message || 'Failed to load properties');
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     const fetchUnits = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         if (!token) {
//           console.error('No authentication token found');
//           throw new Error('No authentication token found');
//         }
//         const response = await api.get('/units');
//         console.log('Units API Response:', response.data);
//         if (!response.data || !Array.isArray(response.data)) {
//           console.error('Invalid response format:', response.data);
//           throw new Error('Invalid response format');
//         }
//         setUnits(
//           response.data.map((unit: any) => {
//             console.log('Mapping unit:', unit);
//             let amenities = [];
//             try {
//               // Handle both array and string cases
//               amenities = Array.isArray(unit.amenities)
//                 ? unit.amenities
//                 : unit.amenities
//                   ? JSON.parse(unit.amenities)
//                   : [];
//             } catch (error) {
//               console.error(`Failed to parse amenities for unit ${unit.id}:`, error);
//               amenities = []; // Fallback to empty array
//             }
//             return {
//               id: unit.id.toString(),
//               propertyId: unit.property_id.toString(),
//               unitNumber: unit.room_no || '',
//               type: unit.type || 'studio',
//               rent: parseFloat(unit.rent) || 0,
//               size: parseInt(unit.size) || 0,
//               status: unit.status || 'available',
//               description: unit.description || '',
//               amenities,
//               createdAt: new Date(unit.created_at),
//             };
//           })
//         );
//       } catch (err: any) {
//         console.error('Units Fetch Error:', err.response?.data || err.message);
//         toast.error(err.response?.data?.message || 'Failed to load units');
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     const fetchTenants = async () => {
//       try {
//         const response = await api.get('/tenants');
//         setTenants(
//           response.data.map((tenant: any) => ({
//             id: tenant.id.toString(),
//             name: tenant.name,
//             email: tenant.email,
//             phone: tenant.phone,
//             propertyId: tenant.propertyId.toString(),
//             // unitId: tenant.unitId ? tenant.unitId.toString() : null,
//             unitIds: tenant.unitIds ? tenant.unitIds.map((id: number) => id.toString()) : [],
//             rentAmount: parseFloat(tenant.rentAmount),
//             moveInDate: new Date(tenant.moveInDate),
//             leaseEndDate: new Date(tenant.leaseEndDate),
//             status: tenant.status,
//             avatar: tenant.avatar || 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//           }))
//         );
//       } catch (err: any) {
//         console.error('Tenants Fetch Error:', err.response?.data || err.message);
//         toast.error(err.response?.data?.message || 'Failed to load tenants');
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     const fetchUsers = async () => {
//       setIsLoading(true);
//       try {
//         const response = await api.get('/users');
//         setUsers(
//           response.data.users.map((user: any) => ({
//             id: user.id.toString(),
//             name: user.name,
//             email: user.email,
//             username: user.username || '',
//             role: user.role,
//             createdAt: new Date(user.created_at),
//             avatar: user.avatar ??'user/default.jpg',
//           }))
//         );
//       } catch (error: any) {
//         toast.error(error.response?.data?.message || 'Failed to load users');
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     const fetchCollections = async () => {
//       setIsLoading(true);
//       try {
//         const response = await api.get('/collections');
//         setCollections(
//           response.data.map((col: any) => ({
//             id: col.id.toString(),
//             tenantId: col.tenant_id.toString(),
//             propertyId: col.property_id.toString(),
//             agreementId: col.agreement_id?.toString(),
//             amount: parseFloat(col.amount),
//             dueDate: new Date(col.due_date),
//             paidDate: col.paid_date ? new Date(col.paid_date) : undefined,
//             status: col.status,
//             method: col.method,
//             notes: col.notes,
//           }))
//         );
//       } catch (error: any) {
//         toast.error(error.response?.data?.message || 'Failed to load collections');
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     const fetchTaxes = async () => {
//       setIsLoading(true);
//       try {
//         const response = await api.get('/taxes');
//         setTaxes(
//           response.data.map((tax: any) => ({
//             id: tax.id.toString(),
//             propertyId: tax.propertyId.toString(),
//             type: tax.type,
//             amount: parseInt(tax.amount),
//             dueDate: new Date(tax.dueDate),
//             paidDate: tax.paidDate ? new Date(tax.paidDate) : undefined,
//             status: tax.status,
//             description: tax.description,
//           }))
//         );
//       } catch (error: any) {
//         toast.error(error.response?.data?.message || 'Failed to load taxes');
//       } finally {
//         setIsLoading(false);
//       }
//     };


//     fetchProperties();
//     fetchUnits();
//     fetchTenants();
//     fetchUsers();
//     fetchCollections();
//     fetchTaxes();

//   }, []);



//   const addProperty = async (property: Omit<Property, 'id' | 'createdAt'>) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       const response = await api.post(
//         '/properties',
//         {
//           ...property,
//           user_id: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!).id : '',
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'multipart/form-data', // Ensure token is sent here
//           },
//         }
//       );

//       const newProperty: Property = {
//         ...response.data.property,
//         id: response.data.property.id.toString(),
//         createdAt: new Date(response.data.property.created_at),
//       };
//       setProperties((prev) => [...prev, newProperty]);
//       toast.success('Property created successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to create property');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // const updateProperty = async (id: string, updates: Partial<Property>) => {
//   //   setIsLoading(true);
//   //   try {
//   //     const token = localStorage.getItem('token');
//   //     if (!token) throw new Error('User not authenticated');

//   //     const response = await api.put(
//   //       `/properties/${id}`,
//   //       updates,
//   //       {
//   //         headers: {
//   //           Authorization: `Bearer ${token}`,
//   //         },
//   //       }
//   //     );

//   //     const updatedProperty: Property = {
//   //       ...response.data.property,
//   //       id: response.data.property.id.toString(),
//   //       createdAt: new Date(response.data.property.created_at),
//   //     };

//   //     setProperties((prev) =>
//   //       prev.map((prop) => (prop.id === id ? updatedProperty : prop))
//   //     );

//   //     toast.success('Property updated successfully');
//   //   } catch (error: any) {
//   //     toast.error(error.response?.data?.message || 'Failed to update property');
//   //     throw error;
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };


// const updateProperty = async (id: string, updates: Partial<Property>) => {
//   setIsLoading(true);
//   try {
//     const token = localStorage.getItem('token');
//     if (!token) throw new Error('User not authenticated');

//     let formData;
//     let config = {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     };

//     // Prepare the data to send
//     const dataToSend = {
//       name: updates.name,
//       address: updates.address,
//       type: updates.type,
//       rent: String(updates.rent),
//       status: updates.status,
//     };

//     if (updates.image instanceof File) {
//       // If a new image file is provided, use FormData
//       formData = new FormData();
//       formData.append('_method', 'PUT'); // Laravel expects this for PUT with FormData
//       formData.append('name', dataToSend.name || '');
//       formData.append('address', dataToSend.address || '');
//       formData.append('type', dataToSend.type || '');
//       formData.append('rent', dataToSend.rent || '');
//       formData.append('status', dataToSend.status || '');
//       formData.append('image', updates.image); // Add the image file

//       config.headers['Content-Type'] = 'multipart/form-data';
//     } else {
//       // If no new image is provided, do not include the image field
//       formData = dataToSend; // Use JSON data
//     }

//     const response = formData instanceof FormData
//       ? await api.post(`/properties/${id}`, formData, config) // Use POST with _method=PUT for file uploads
//       : await api.put(`/properties/${id}`, formData, config); // Use PUT for JSON data

//     const updatedProperty: Property = {
//       ...response.data.property,
//       id: response.data.property.id.toString(),
//       createdAt: new Date(response.data.property.created_at),
//     };

//     setProperties((prev) =>
//       prev.map((prop) => (prop.id === id ? updatedProperty : prop))
//     );

//     toast.success('Property updated successfully');
//   } catch (error: any) {
//     toast.error(error.response?.data?.message || 'Failed to update property');
//     throw error;
//   } finally {
//     setIsLoading(false);
//   }
// };


//   const deleteProperty = async (id: string) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       await api.delete(`/properties/${id}`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       setProperties((prev) => prev.filter((prop) => prop.id !== id));
//       toast.success('Property deleted successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to delete property');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   const addUnit = async (unit: Omit<Unit, 'id' | 'createdAt'>) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');
//       const response = await api.post(
//         '/units',
//         {
//           property_id: unit.propertyId,
//           room_no: unit.unitNumber,
//           type: unit.type,
//           rent: unit.rent,
//           size: unit.size,
//           status: unit.status,
//           amenities: JSON.stringify(unit.amenities || []),
//           description: unit.description,
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       const newUnit: Unit = {
//         id: response.data.unit.id.toString(),
//         propertyId: response.data.unit.property_id.toString(),
//         unitNumber: response.data.unit.room_no,
//         type: response.data.unit.type,
//         rent: parseFloat(response.data.unit.rent),
//         size: parseInt(response.data.unit.size),
//         status: response.data.unit.status,
//         description: response.data.unit.description,
//         amenities: Array.isArray(response.data.unit.amenities)
//           ? response.data.unit.amenities
//           : JSON.parse(response.data.unit.amenities || '[]'),
//         createdAt: new Date(response.data.unit.created_at),
//       };

//       setUnits((prev) => [...prev, newUnit]);
//       toast.success('Unit created successfully');
//     } catch (err: any) {
//       console.error('Add Unit Error:', err.response?.data || err.message);
//       toast.error(err.response?.data?.message || 'Failed to create unit');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // const updateUnit = async (id: string, updates: Partial<Unit>) => {
//   //   setIsLoading(true);
//   //   try {
//   //     const token = localStorage.getItem('token');

//   //     const response = await api.put(
//   //       `/units/${id}`,
//   //       {
//   //         ...updates,
//   //         room_no: updates.unitNumber,
//   //       },
//   //       {
//   //         headers: { Authorization: `Bearer ${token}` },
//   //       }
//   //     );

//   //     const updatedUnit = response.data.unit;

//   //     setUnits((prev) =>
//   //       prev.map((unit) =>
//   //         unit.id === id
//   //           ? {
//   //               ...unit,
//   //               ...updates,
//   //               unitNumber: updatedUnit.room_no,
//   //               createdAt: new Date(updatedUnit.created_at),
//   //             }
//   //           : unit
//   //       )
//   //     );

//   //     toast.success('Unit updated');
//   //   } catch (err: any) {
//   //     toast.error(err.response?.data?.message || 'Failed to update unit');
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };
//   const updateUnit = async (id: string, updates: Partial<Unit>) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       const response = await api.put(
//         `/units/${id}`,
//         {
//           ...updates,
//           room_no: updates.unitNumber,
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       const updatedUnit = response.data.unit;

//       // Update units state
//       setUnits((prev) =>
//         prev.map((unit) =>
//           unit.id === id
//             ? {
//               ...unit,
//               ...updates,
//               unitNumber: updatedUnit.room_no,
//               createdAt: new Date(updatedUnit.created_at),
//             }
//             : unit
//         )
//       );

//       // If the rent was updated, update the rentAmount for associated tenants
//       if (updates.rent !== undefined) {
//         setTenants((prevTenants) =>
//           prevTenants.map((tenant) => {
//             // Check if the tenant is associated with the updated unit
//             if (tenant.unitIds.includes(id)) {
//               // For simplicity, assume rentAmount is the sum of all associated units' rents
//               const updatedUnitIds = tenant.unitIds.map((unitId) => {
//                 if (unitId === id) {
//                   return { ...units.find((u) => u.id === unitId), rent: parseFloat(updatedUnit.rent) };
//                 }
//                 return units.find((u) => u.id === unitId);
//               });
//               const newRentAmount = updatedUnitIds.reduce((sum, unit) => sum + (unit?.rent || 0), 0);

//               return {
//                 ...tenant,
//                 rentAmount: newRentAmount,
//               };
//             }
//             return tenant;
//           })
//         );

//       }

//       toast.success('Unit updated');
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || 'Failed to update unit');
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   const deleteUnit = async (id: string) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       await api.delete(`/units/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setUnits((prev) => prev.filter((unit) => unit.id !== id));
//       toast.success('Unit deleted');
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || 'Failed to delete unit');
//     } finally {
//       setIsLoading(false);
//     }
//   };




//   const addTenant = async (tenant: Omit<Tenant, 'id'>) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       const response = await api.post('/tenants', {
//         name: tenant.name,
//         email: tenant.email,
//         phone: tenant.phone,
//         property_id: tenant.propertyId,
//         // unit_id: tenant.unitId,
//         unit_ids: tenant.unitIds,
//         rent_amount: tenant.rentAmount,
//         move_in_date: tenant.moveInDate.toISOString().split('T')[0],
//         lease_end_date: tenant.leaseEndDate.toISOString().split('T')[0],
//         status: tenant.status,
//         avatar: tenant.avatar,
//       }, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const newTenant: Tenant = {
//         ...response.data.tenant,
//         id: response.data.tenant.id.toString(),
//         propertyId: response.data.tenant.propertyId.toString(),
//         // unitId: response.data.tenant.unitId ? response.data.tenant.unitId.toString() : null,
//         unitIds: response.data.tenant.unitIds.map((id: number) => id.toString()),
//         rentAmount: parseFloat(response.data.tenant.rentAmount),
//         moveInDate: new Date(response.data.tenant.moveInDate),
//         leaseEndDate: new Date(response.data.tenant.leaseEndDate),
//       };

//       setTenants((prev) => [...prev, newTenant]);
//       toast.success('Tenant created successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to create tenant');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const updateTenant = async (id: string, updates: Partial<Tenant>) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       const response = await api.put(`/tenants/${id}`, {
//         name: updates.name,
//         email: updates.email,
//         phone: updates.phone,
//         property_id: updates.propertyId,
//         // unit_id: updates.unitId,
//         unit_ids: updates.unitIds,
//         rent_amount: updates.rentAmount,
//         move_in_date: updates.moveInDate?.toISOString().split('T')[0],
//         lease_end_date: updates.leaseEndDate?.toISOString().split('T')[0],
//         status: updates.status,
//         avatar: updates.avatar,
//       }, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const updatedTenant: Tenant = {
//         ...response.data.tenant,
//         id: response.data.tenant.id.toString(),
//         propertyId: response.data.tenant.propertyId.toString(),
//         // unitId: response.data.tenant.unitId ? response.data.tenant.unitId.toString() : null,
//         unitIds: response.data.tenant.unitIds.map((id: number) => id.toString()),
//         rentAmount: parseFloat(response.data.tenant.rentAmount),
//         moveInDate: new Date(response.data.tenant.moveInDate),
//         leaseEndDate: new Date(response.data.tenant.leaseEndDate),
//       };

//       setTenants((prev) =>
//         prev.map((tenant) => (tenant.id === id ? updatedTenant : tenant))
//       );
//       toast.success('Tenant updated successfully');
//       // return updatedTenant; // Return the updated tenant
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to update tenant');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const deleteTenant = async (id: string) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       await api.delete(`/tenants/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setTenants((prev) => prev.filter((tenant) => tenant.id !== id));
//       setCollections((prev) => prev.filter((collection) => collection.tenantId !== id));
//       toast.success('Tenant deleted successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to delete tenant');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };


//   const getUnitsByProperty = async (propertyId: string): Promise<Unit[]> => {
//     try {
//       const response = await api.get(`/properties/${propertyId}/units`, {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
//       });
//       return response.data.map((unit: any) => ({
//         id: unit.id.toString(),
//         propertyId: unit.property_id.toString(),
//         unitNumber: unit.room_no,
//         type: unit.type,
//         rent: parseFloat(unit.rent),
//         size: parseInt(unit.size),
//         status: unit.status,
//         description: unit.description,
//         amenities: unit.amenities,
//         createdAt: new Date(unit.created_at),
//       }));
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to load units for property');
//       return [];
//     }
//   };

//   // const addUser = async (user: Omit<User, 'id' | 'createdAt'> & { password: string }) => {
//   //   setIsLoading(true);
//   //   try {
//   //     const token = localStorage.getItem('token');
//   //     if (!token) throw new Error('User not authenticated');

//   //     const response = await api.post(
//   //       '/users',
//   //       {
//   //         name: user.name,
//   //         email: user.email,
//   //         username: user.username,
//   //         password: user.password,
//   //         role: user.role,
//   //         image: user.avatar || 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
//   //       },
//   //       {
//   //         headers: { Authorization: `Bearer ${token}` },
//   //       }
//   //     );

//   //     const newUser: User = {
//   //       ...response.data.user,
//   //       id: response.data.user.id.toString(),
//   //       createdAt: new Date(response.data.user.created_at),
//   //       avatar: response.data.user.avatar,
//   //     };

//   //     setUsers((prev) => [...prev, newUser]);
//   //     toast.success('User created successfully');
//   //   } catch (error: any) {
//   //     toast.error(error.response?.data?.message || 'Failed to create user');
//   //     throw error;
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };
//   const addUser = async (user: Omit<User, 'id' | 'createdAt'> & { password: string; password_confirmation?: string }) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       const response = await api.post(
//         '/users',
//         {
//           name: user.name,
//           email: user.email,
//           username: user.username,
//           password: user.password,
//           password_confirmation: user.password_confirmation, // Add this line
//           role: user.role,
//           image: user.avatar ?? 'user/default.jpg',
//         },
//         {
//           headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data', },

//         }
//       );

//       const newUser: User = {
//         ...response.data.user,
//         id: response.data.user.id.toString(),
//         createdAt: new Date(response.data.user.created_at),
//         avatar: response.data.user.avatar,
//       };

//       setUsers((prev) => [...prev, newUser]);
//       toast.success('User created successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to create user');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   // const updateUser = async (id: string, user: Partial<User> & { password?: string; password_confirmation?: string }) => {
//   //   if (!user) {
//   //     console.error('updateUser: No user data provided');
//   //     return;
//   //   }

//   //   setIsLoading(true);
//   //   try {
//   //     const token = localStorage.getItem('token');
//   //     if (!token) throw new Error('User not authenticated');

//   //     const response = await api.put(
//   //       `/users/${id}`,
//   //       {
//   //         name: user.name,
//   //         email: user.email,
//   //         username: user.username,
//   //         password: user.password,
//   //         password_confirmation: user.password_confirmation,
//   //         role: user.role,
//   //         image: user.avatar || '',
//   //       },
//   //       {
//   //         headers: { Authorization: `Bearer ${token}` },
//   //       }
//   //     );

//   //     const updatedUser: User = {
//   //       ...response.data.user,
//   //       id: response.data.user.id.toString(),
//   //       createdAt: new Date(response.data.user.created_at),
//   //       avatar: response.data.user.avatar,
//   //     };

//   //     setUsers((prev) =>
//   //       prev.map((u) => (u.id === id ? updatedUser : u))
//   //     );
//   //     toast.success('User updated successfully');
//   //   } catch (error: any) {
//   //     console.error('Update user error:', error.response?.data || error.message);
//   //     toast.error(error.response?.data?.message || 'Failed to update user');
//   //     throw error;
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };

//   const updateUser = async (id: string, user: Partial<User> & { password?: string; password_confirmation?: string }) => {
//   if (!user) {
//     console.error('updateUser: No user data provided');
//     return;
//   }

//   setIsLoading(true);
//   try {
//     const token = localStorage.getItem('token');
//     if (!token) throw new Error('User not authenticated');

//     let formData: FormData | object;
//     let isFormData = false;
//     const dataToSend = {
//       name: user.name,
//       email: user.email,
//       username: user.username,
//       password: user.password,
//       password_confirmation: user.password_confirmation,
//       role: user.role,
//     };

//     if (user.avatar instanceof File) {
//       formData = new FormData();
//       formData.append('_method', 'PUT'); // Spoof PUT for Laravel
//       Object.entries(dataToSend).forEach(([key, value]) => {
//         if (value !== undefined) formData.append(key, value as string);
//       });
//       formData.append('image', user.avatar);
//       isFormData = true;
//     } else {
//       formData = dataToSend; // JSON if no file
//       // Don't include image if string—backend keeps old
//     }

//     const config = {
//       headers: { Authorization: `Bearer ${token}` },
//     };
//     if (isFormData) {
//       config.headers['Content-Type'] = 'multipart/form-data';
//     }

//     const response = isFormData
//       ? await api.post(`/users/${id}`, formData, config)
//       : await api.put(`/users/${id}`, formData, config);

//     const updatedUser: User = {
//         ...response.data.user,
//         id: response.data.user.id.toString(),
//         createdAt: new Date(response.data.user.created_at),
//         avatar: response.data.user.avatar,
//       };

//       setUsers((prev) =>
//         prev.map((u) => (u.id === id ? updatedUser : u))
//       );
//       toast.success('User updated successfully');
//   } catch (error: any) {
//    console.error('Update user error:', error.response?.data || error.message);
//       toast.error(error.response?.data?.message || 'Failed to update user');
//       throw error;
//   } finally {
//     setIsLoading(false);
//   }
// };


//   const deleteUser = async (id: string) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       await api.delete(`/users/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setUsers((prev) => prev.filter((u) => u.id !== id));
//       toast.success('User deleted successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to delete user');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const addCollection = async (collection: Omit<Collection, 'id'>) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       const response = await api.post(
//         '/collections',
//         {
//           tenant_id: collection.tenantId,
//           property_id: collection.propertyId,
//           agreement_id: collection.agreementId,
//           amount: collection.amount,
//           due_date: collection.dueDate.toISOString().split('T')[0],
//           status: collection.status,
//           method: collection.method || 'neft',
//           notes: collection.notes,
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       const newCollection: Collection = {
//         id: response.data.collection.id.toString(),
//         tenantId: response.data.collection.tenant_id.toString(),
//         propertyId: response.data.collection.property_id.toString(),
//         agreementId: response.data.collection.agreement_id?.toString(),
//         amount: parseFloat(response.data.collection.amount),
//         dueDate: new Date(response.data.collection.due_date),
//         paidDate: response.data.collection.paid_date ? new Date(response.data.collection.paid_date) : undefined,
//         status: response.data.collection.status,
//         method: response.data.collection.method,
//         notes: response.data.collection.notes,
//       };

//       setCollections((prev) => [...prev, newCollection]);
//       toast.success('Collection created successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to create collection');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const updateCollection = async (id: string, updates: Partial<Collection>) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       const response = await api.put(
//         `/collections/${id}`,
//         {
//           tenant_id: updates.tenantId,
//           property_id: updates.propertyId,
//           agreement_id: updates.agreementId,
//           amount: updates.amount,
//           due_date: updates.dueDate?.toISOString().split('T')[0],
//           status: updates.status,
//           method: updates.method,
//           notes: updates.notes,
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       const updatedCollection: Collection = {
//         id: response.data.collection.id.toString(),
//         tenantId: response.data.collection.tenant_id.toString(),
//         propertyId: response.data.collection.property_id.toString(),
//         agreementId: response.data.collection.agreement_id?.toString(),
//         amount: parseFloat(response.data.collection.amount),
//         dueDate: new Date(response.data.collection.due_date),
//         paidDate: response.data.collection.paid_date ? new Date(response.data.collection.paid_date) : undefined,
//         status: response.data.collection.status,
//         method: response.data.collection.method,
//         notes: response.data.collection.notes,
//       };

//       setCollections((prev) =>
//         prev.map((col) => (col.id === id ? updatedCollection : col))
//       );
//       toast.success('Collection updated successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to update collection');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const deleteCollection = async (id: string) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       await api.delete(`/collections/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setCollections((prev) => prev.filter((col) => col.id !== id));
//       toast.success('Collection deleted successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to delete collection');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const addTax = async (tax: Omit<Tax, 'id'>) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       const response = await api.post(
//         '/taxes',
//         {
//           propertyId: tax.propertyId,
//           type: tax.type,
//           amount: tax.amount,
//           dueDate: tax.dueDate.toISOString().split('T')[0],
//           status: tax.status,
//           description: tax.description,
//           // paymentMode: tax.paymentMode || 'neft',
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       const newTax: Tax = {
//         id: response.data.tax.id.toString(),
//         propertyId: response.data.tax.propertyId.toString(),
//         type: response.data.tax.type,
//         amount: parseInt(response.data.tax.amount),
//         dueDate: new Date(response.data.tax.dueDate),
//         paidDate: response.data.tax.paidDate ? new Date(response.data.tax.paidDate) : undefined,
//         status: response.data.tax.status,
//         description: response.data.tax.description,
//       };

//       setTaxes((prev) => [...prev, newTax]);
//       toast.success('Tax created successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to create tax');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const updateTax = async (id: string, updates: Partial<Tax>) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       // Fetch the existing tax to get all required fields
//       // const existingTax = taxes.find((tax) => tax.id === id);
//       const existingTax = taxes.find((tax) => String(tax.id) === String(id));

//       if (!existingTax) throw new Error('Tax not found');

//       const response = await api.put(
//         `/taxes/${id}`,
//         {
//           propertyId: updates.propertyId ?? existingTax.propertyId,
//           type: updates.type ?? existingTax.type,
//           amount: updates.amount ?? existingTax.amount,
//           dueDate: updates.dueDate?.toISOString().split('T')[0] ?? existingTax.dueDate.toISOString().split('T')[0],
//           status: updates.status ?? existingTax.status,
//           description: updates.description ?? existingTax.description,
//           paymentMode: 'neft', // Default payment mode or fetch from existing tax if available
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       const updatedTax: Tax = {
//         id: response.data.tax.id.toString(),
//         propertyId: response.data.tax.propertyId.toString(),
//         type: response.data.tax.type,
//         amount: parseInt(response.data.tax.amount),
//         dueDate: new Date(response.data.tax.dueDate),
//         paidDate: response.data.tax.paidDate ? new Date(response.data.tax.paidDate) : undefined,
//         status: response.data.tax.status,
//         description: response.data.tax.description,

//       };

//       setTaxes((prev) =>
//         prev.map((tax) => (tax.id === id ? updatedTax : tax))
//       );
//       console.log('Before:', taxes.find(t => t.id === id));
//       console.log('After updateTax:', updatedTax);

//       toast.success('Tax updated successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to update tax');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const deleteTax = async (id: string) => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) throw new Error('User not authenticated');

//       await api.delete(`/taxes/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setTaxes((prev) => prev.filter((tax) => tax.id !== id));
//       toast.success('Tax deleted successfully');
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || 'Failed to delete tax');
//       throw error;
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   return (
//     <AppContext.Provider
//       value={{
//         properties,
//         units,
//         tenants,
//         users,
//         collections,
//         taxes,
//         addProperty,
//         addUnit,
//         addTenant,
//         addUser,
//         updateUser,
//         deleteUser,
//         addCollection,
//         addTax,
//         updateCollection,
//         updateTax,
//         updateTenant,

//         updateProperty,
//         deleteProperty,
//         updateUnit,
//         deleteTenant,
//         deleteUnit,
//         deleteCollection,
//         isLoading,
//         getUnitsByProperty,
//         deleteTax,

//       }}
//     >
//       {children}
//     </AppContext.Provider>
//   );
// };



import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
type ThemeMode = 'light' | 'dark' | 'auto';


export interface Property {
  id: string;
  name: string;
  address: string;
  type: 'apartment' | 'house' | 'commercial';
  rent: number;
  status: 'available' | 'occupied' | 'maintenance';
  image?: string | File;
  createdAt: Date;
}

export interface Unit {
  id: string;
  propertyId: string;
  unitNumber: string;
  type: 'studio' | '1br' | '2br' | '3br' | '4br' | 'commercial';
  rent: number;
  size: number;
  status: 'available' | 'occupied' | 'maintenance';
  description?: string;
  amenities: string[];
  createdAt: Date;
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyId: string;
  unitIds: string[];
  rentAmount: number;
  moveInDate: Date;
  leaseEndDate: Date;
  status: 'active' | 'inactive';
  avatar?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  username?: string;
  role: 'admin' | 'user' | 'property_manager';
  createdAt: Date;
  avatar?: string | File;
}

export interface Collection {
  id: string;
  tenantId: string;
  propertyId: string;
  agreementId?: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'pending' | 'paid' | 'overdue';
  method?: 'cash' | 'check' | 'neft' | 'rtgs';
  notes?: string;
}

export interface Tax {
  id: string;
  propertyId: string;
  type: 'property' | 'income' | 'other';
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'pending' | 'paid' | 'overdue';
  description: string;
  paymentMode?: 'cash' | 'check' | 'neft' | 'rtgs';
}

interface AppContextType {
  properties: Property[];
  units: Unit[];
  tenants: Tenant[];
  users: User[];
  collections: Collection[];
  taxes: Tax[];
  currency: { code: string; symbol: string };
  theme: ThemeMode; // Add theme to context
  setTheme: (theme: ThemeMode) => void; // Added currency to context for user-specific currency handling
  formatCurrency: (amount: number) => string; // Added function to format amounts with currency symbol
  refreshSettings: () => Promise<void>; // Added to refresh settings after changes in Settings component
  addProperty: (property: Omit<Property, 'id' | 'createdAt'>) => void;
  addUnit: (unit: Omit<Unit, 'id' | 'createdAt'>) => void;
  addTenant: (tenant: Omit<Tenant, 'id'>) => void;
  addUser: (user: Omit<User, 'id' | 'createdAt'> & { password: string; password_confirmation?: string }) => void;
  updateUser: (id: string, user: Partial<User> & { password?: string; password_confirmation?: string }) => void;
  deleteUser: (id: string) => void;
  addTax: (tax: Omit<Tax, 'id'>) => void;
  updateTax: (id: string, updates: Partial<Tax>) => void;
  updateTenant: (id: string, updates: Partial<Tenant>) => void;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  updateUnit: (id: string, updates: Partial<Unit>) => void;
  deleteTenant: (id: string) => void;
  deleteUnit: (id: string) => void;
  deleteProperty: (id: string) => Promise<void>;
  isLoading: boolean;
  getUnitsByProperty: (propertyId: string) => Promise<Unit[]>;
  addCollection: (collection: Omit<Collection, 'id'>) => Promise<void>;
  updateCollection: (id: string, updates: Partial<Collection>) => Promise<void>;
  deleteCollection: (id: string) => Promise<void>;
  deleteTax: (id: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [units, setUnits] = useState<Unit[]>([]);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [taxes, setTaxes] = useState<Tax[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [currency, setCurrency] = useState<{ code: string; symbol: string }>({ code: 'USD', symbol: '$' });

  // Currency mapping (aligned with Settings component)
  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' },
    { code: 'MXN', name: 'Mexican Peso', symbol: '$' },
  ];

  // Added function to format monetary amounts with user's currency symbol
  // const formatCurrency = (amount: number): string => {
  //   const currencySymbol = currency.symbol || '$';
  //   return `${currencySymbol}${amount.toFixed(2)}`;
  // };
  const formatCurrency = (amount: number | undefined | null): string => {
    const currencySymbol = currency.symbol || '$';
    if (amount == null || isNaN(amount)) {
      console.warn('Invalid amount passed to formatCurrency:', amount);
      return `${currencySymbol}0.00`; // Fallback value
    }
    return `${currencySymbol}${amount.toFixed(2)}`;
  };

  const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
  });

  // Added function to refresh settings, used when Settings component saves changes
  const refreshSettings = async () => {
    try {
      const response = await api.get('/settings', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      const userCurrency = response.data.currency || 'USD';
      const currencyData = currencies.find((c) => c.code === userCurrency) || currencies[0];
      setCurrency({ code: userCurrency, symbol: currencyData.symbol });
    } catch (error: any) {
      console.error('Error refreshing settings:', error);
      toast.error('Failed to refresh user settings');
    }
  };
  const updatePropertyRent = async (propertyId: string) => {
    try {
      const response = await api.get(`/properties/${propertyId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      const updatedProperty = response.data;
      setProperties((prev) =>
        prev.map((prop) =>
          prop.id === propertyId
            ? {
              ...prop,
              rent: parseFloat(updatedProperty.rent),
            }
            : prop
        )
      );
    } catch (error: any) {
      console.error('Error updating property rent:', error);
      toast.error('Failed to update property rent');
    }
  };



  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    // Fetch user settings to set currency
    const fetchSettings = async () => {
      try {
        const response = await api.get('/settings');
        const userCurrency = response.data.currency || 'USD';
        const currencyData = currencies.find((c) => c.code === userCurrency) || currencies[0];
        setCurrency({ code: userCurrency, symbol: currencyData.symbol });
      } catch (error: any) {
        console.error('Error fetching settings:', error);
        toast.error('Failed to load user settings');
      }
    };

    const fetchProperties = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/properties');
        setProperties(
          response.data.map((prop: any) => ({
            id: prop.id.toString(),
            name: prop.name,
            address: prop.address,
            type: prop.type,
            rent: parseFloat(prop.rent),
            status: prop.status,
            image: prop.image || '',
            createdAt: new Date(prop.created_at),
          }))
        );
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to load properties');
      } finally {
        setIsLoading(false);
      }
    };

    const fetchUnits = async () => {
      try {
        const response = await api.get('/units');
        setUnits(
          response.data.map((unit: any) => {
            let amenities = [];
            try {
              amenities = Array.isArray(unit.amenities)
                ? unit.amenities
                : unit.amenities
                  ? JSON.parse(unit.amenities)
                  : [];
            } catch (error) {
              console.error(`Failed to parse amenities for unit ${unit.id}:`, error);
              amenities = [];
            }
            return {
              id: unit.id.toString(),
              propertyId: unit.property_id.toString(),
              unitNumber: unit.room_no || '',
              type: unit.type || 'studio',
              rent: parseFloat(unit.rent) || 0,
              size: parseInt(unit.size) || 0,
              status: unit.status || 'available',
              description: unit.description || '',
              amenities,
              createdAt: new Date(unit.created_at),
            };
          })
        );
      } catch (err: any) {
        console.error('Units Fetch Error:', err.response?.data || err.message);
        toast.error(err.response?.data?.message || 'Failed to load units');
      } finally {
        setIsLoading(false);
      }
    };

    const fetchTenants = async () => {
      try {
        const response = await api.get('/tenants');
        setTenants(
          response.data.map((tenant: any) => ({
            id: tenant.id.toString(),
            name: tenant.name,
            email: tenant.email,
            phone: tenant.phone,
            propertyId: tenant.propertyId.toString(),
            unitIds: tenant.unitIds ? tenant.unitIds.map((id: number) => id.toString()) : [],
            rentAmount: parseFloat(tenant.rentAmount),
            moveInDate: new Date(tenant.moveInDate),
            leaseEndDate: new Date(tenant.leaseEndDate),
            status: tenant.status,
            avatar: tenant.avatar || 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
          }))
        );
      } catch (err: any) {
        console.error('Tenants Fetch Error:', err.response?.data || err.message);
        toast.error(err.response?.data?.message || 'Failed to load tenants');
      } finally {
        setIsLoading(false);
      }
    };

    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/users');
        setUsers(
          response.data.users.map((user: any) => ({
            id: user.id.toString(),
            name: user.name,
            email: user.email,
            username: user.username || '',
            role: user.role,
            createdAt: new Date(user.created_at),
            avatar: user.avatar ?? 'user/default.jpg',
          }))
        );
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to load users');
      } finally {
        setIsLoading(false);
      }
    };

    const fetchCollections = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/collections');
        setCollections(
          response.data.map((col: any) => ({
            id: col.id.toString(),
            tenantId: col.tenant_id.toString(),
            propertyId: col.property_id.toString(),
            agreementId: col.agreement_id?.toString(),
            amount: parseFloat(col.amount),
            dueDate: new Date(col.due_date),
            paidDate: col.paid_date ? new Date(col.paid_date) : undefined,
            status: col.status,
            method: col.method,
            notes: col.notes,
          }))
        );
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to load collections');
      } finally {
        setIsLoading(false);
      }
    };

    const fetchTaxes = async () => {
      setIsLoading(true);
      try {
        const response = await api.get('/taxes');
        setTaxes(
          response.data.map((tax: any) => ({
            id: tax.id.toString(),
            propertyId: tax.propertyId.toString(),
            type: tax.type,
            amount: parseFloat(tax.amount), // Changed from parseInt to parseFloat for decimal support
            dueDate: new Date(tax.dueDate),
            paidDate: tax.paidDate ? new Date(tax.paidDate) : undefined,
            status: tax.status,
            description: tax.description,
          }))
        );
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to load taxes');
      } finally {
        setIsLoading(false);
      }
    };

    // Call all fetch functions including settings
    fetchSettings();
    fetchProperties();
    fetchUnits();
    fetchTenants();
    fetchUsers();
    fetchCollections();
    fetchTaxes();
  }, []);
  useEffect(() => {
    const applyTheme = () => {
      const root = document.documentElement;
      if (theme === 'dark') {
        root.classList.add('dark');
      } else if (theme === 'auto') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.classList.toggle('dark', prefersDark);
      } else {
        root.classList.remove('dark');
      }
    };
    applyTheme();

    // Handle system theme changes for 'auto' mode
    if (theme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme();
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  const addProperty = async (property: Omit<Property, 'id' | 'createdAt'>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      const response = await api.post(
        '/properties',
        {
          ...property,
          user_id: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!).id : '',
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      const newProperty: Property = {
        ...response.data.property,
        id: response.data.property.id.toString(),
        createdAt: new Date(response.data.property.created_at),
      };
      setProperties((prev) => [...prev, newProperty]);
      toast.success('Property created successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create property');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProperty = async (id: string, updates: Partial<Property>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      let formData;
      let config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const dataToSend = {
        name: updates.name,
        address: updates.address,
        type: updates.type,
        rent: String(updates.rent),
        status: updates.status,
      };

      if (updates.image instanceof File) {
        formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('name', dataToSend.name || '');
        formData.append('address', dataToSend.address || '');
        formData.append('type', dataToSend.type || '');
        formData.append('rent', dataToSend.rent || '');
        formData.append('status', dataToSend.status || '');
        formData.append('image', updates.image);
        config.headers['Content-Type'] = 'multipart/form-data';
      } else {
        formData = dataToSend;
      }

      const response = formData instanceof FormData
        ? await api.post(`/properties/${id}`, formData, config)
        : await api.put(`/properties/${id}`, formData, config);

      const updatedProperty: Property = {
        ...response.data.property,
        id: response.data.property.id.toString(),
        createdAt: new Date(response.data.property.created_at),
      };

      setProperties((prev) =>
        prev.map((prop) => (prop.id === id ? updatedProperty : prop))
      );

      toast.success('Property updated successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update property');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteProperty = async (id: string) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      await api.delete(`/properties/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProperties((prev) => prev.filter((prop) => prop.id !== id));
      toast.success('Property deleted successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete property');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const addUnit = async (unit: Omit<Unit, 'id' | 'createdAt'>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');
      const response = await api.post(
        '/units',
        {
          property_id: unit.propertyId,
          room_no: unit.unitNumber,
          type: unit.type,
          rent: unit.rent,
          size: unit.size,
          status: unit.status,
          amenities: JSON.stringify(unit.amenities || []),
          description: unit.description,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const newUnit: Unit = {
        id: response.data.unit.id.toString(),
        propertyId: response.data.unit.property_id.toString(),
        unitNumber: response.data.unit.room_no,
        type: response.data.unit.type,
        rent: parseFloat(response.data.unit.rent),
        size: parseInt(response.data.unit.size),
        status: response.data.unit.status,
        description: response.data.unit.description,
        amenities: Array.isArray(response.data.unit.amenities)
          ? response.data.unit.amenities
          : JSON.parse(response.data.unit.amenities || '[]'),
        createdAt: new Date(response.data.unit.created_at),
      };

      setUnits((prev) => [...prev, newUnit]);
      const propertyUnits = units.filter((u) => u.propertyId === unit.propertyId).concat(newUnit);
      const newTotalRent = propertyUnits.reduce((sum, u) => sum + u.rent, 0);
      setProperties((prev) =>
        prev.map((prop) =>
          prop.id === unit.propertyId ? { ...prop, rent: newTotalRent } : prop
        )
      );
      await updatePropertyRent(unit.propertyId);

      toast.success('Unit created successfully');
    } catch (err: any) {
      console.error('Add Unit Error:', err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Failed to create unit');
    } finally {
      setIsLoading(false);
    }
  };

  const updateUnit = async (id: string, updates: Partial<Unit>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      const response = await api.put(
        `/units/${id}`,
        {
          ...updates,
          room_no: updates.unitNumber,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const updatedUnit = response.data.unit;

      setUnits((prev) =>
        prev.map((unit) =>
          unit.id === id
            ? {
              ...unit,
              ...updates,
              unitNumber: updatedUnit.room_no,
              createdAt: new Date(updatedUnit.created_at),
            }
            : unit
        )
      );

      if (updates.rent !== undefined) {
        setTenants((prevTenants) =>
          prevTenants.map((tenant) => {
            if (tenant.unitIds.includes(id)) {
              const updatedUnitIds = tenant.unitIds.map((unitId) => {
                if (unitId === id) {
                  return { ...units.find((u) => u.id === unitId), rent: parseFloat(updatedUnit.rent) };
                }
                return units.find((u) => u.id === unitId);
              });
              const newRentAmount = updatedUnitIds.reduce((sum, unit) => sum + (unit?.rent || 0), 0);
              return {
                ...tenant,
                rentAmount: newRentAmount,
              };
            }
            return tenant;
          })
        );
      }
      // Calculate and update property rent locally
      const propertyId = units.find((u) => u.id === id)?.propertyId;
      if (propertyId) {
        const propertyUnits = units.filter((u) => u.propertyId === propertyId);
        const newTotalRent = propertyUnits.reduce((sum, u) => sum + u.rent, 0);
        setProperties((prev) =>
          prev.map((prop) =>
            prop.id === propertyId ? { ...prop, rent: newTotalRent } : prop
          )
        );
      }
      await getUnitsByProperty(unit.propertyId);
      toast.success('Unit updated');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update unit');
    } finally {
      setIsLoading(false);
    }
  };

  const deleteUnit = async (id: string) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/units/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUnits((prev) => prev.filter((unit) => unit.id !== id));
      await updatePropertyRent(unit.propertyId);
      toast.success('Unit deleted');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to delete unit');
    } finally {
      setIsLoading(false);
    }
  };

  const addTenant = async (tenant: Omit<Tenant, 'id'>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      const response = await api.post(
        '/tenants',
        {
          name: tenant.name,
          email: tenant.email,
          phone: tenant.phone,
          property_id: tenant.propertyId,
          unit_ids: tenant.unitIds,
          rent_amount: tenant.rentAmount,
          move_in_date: tenant.moveInDate.toISOString().split('T')[0],
          lease_end_date: tenant.leaseEndDate.toISOString().split('T')[0],
          status: tenant.status,
          avatar: tenant.avatar,
        },
        {
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
        }
      );

      const newTenant: Tenant = {
        ...response.data.tenant,
        id: response.data.tenant.id.toString(),
        propertyId: response.data.tenant.propertyId.toString(),
        unitIds: response.data.tenant.unitIds.map((id: number) => id.toString()),
        rentAmount: parseFloat(response.data.tenant.rentAmount),
        moveInDate: new Date(response.data.tenant.moveInDate),
        leaseEndDate: new Date(response.data.tenant.leaseEndDate),
      };

      setTenants((prev) => [...prev, newTenant]);
      toast.success('Tenant created successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create tenant');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // const updateTenant = async (id: string, updates: Partial<Tenant>) => {
  //   setIsLoading(true);
  //   try {
  //     const token = localStorage.getItem('token');
  //     if (!token) throw new Error('User not authenticated');

  //     const response = await api.put(
  //       `/tenants/${id}`,

  //       {
  //         name: updates.name,
  //         email: updates.email,
  //         phone: updates.phone,
  //         property_id: updates.propertyId,
  //         unit_ids: updates.unitIds,
  //         rent_amount: updates.rentAmount,
  //         move_in_date: updates.moveInDate?.toISOString().split('T')[0],
  //         lease_end_date: updates.leaseEndDate?.toISOString().split('T')[0],
  //         status: updates.status,
  //         avatar: updates.avatar,
  //       },
  //       {
  //         headers: { Authorization: `Bearer ${token}` },
  //       }
  //     );

  //     const updatedTenant: Tenant = {
  //       ...response.data.tenant,
  //       id: response.data.tenant.id.toString(),
  //       propertyId: response.data.tenant.propertyId.toString(),
  //       unitIds: response.data.tenant.unitIds.map((id: number) => id.toString()),
  //       rentAmount: parseFloat(response.data.tenant.rentAmount),
  //       moveInDate: new Date(response.data.tenant.moveInDate),
  //       leaseEndDate: new Date(response.data.tenant.leaseEndDate),
  //     };

  //     setTenants((prev) =>
  //       prev.map((tenant) => (tenant.id === id ? updatedTenant : tenant))
  //     );
  //     toast.success('Tenant updated successfully');
  //   } catch (error: any) {
  //     toast.error(error.response?.data?.message || 'Failed to update tenant');
  //     throw error;
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  const updateTenant = async (id: string, updates: Partial<Tenant>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      let formData: FormData | object;
      let isFormData = false;
      const dataToSend = {
        name: updates.name,
        email: updates.email,
        phone: updates.phone,
        property_id: updates.propertyId,
        unit_ids: updates.unitIds,
        rent_amount: updates.rentAmount,
        move_in_date: updates.moveInDate?.toISOString().split('T')[0],
        lease_end_date: updates.leaseEndDate?.toISOString().split('T')[0],
        status: updates.status,
      };

      if (updates.avatar instanceof File) {
        formData = new FormData();
        formData.append('_method', 'PUT'); // Spoof PUT for Laravel
        Object.entries(dataToSend).forEach(([key, value]) => {
          if (value !== undefined) {
            if (key === 'unit_ids') {
              (value as string[]).forEach((unitId, index) => {
                formData.append(`unit_ids[${index}]`, unitId);
              });
            } else {
              formData.append(key, value as string);
            }
          }
        });
        formData.append('avatar', updates.avatar);
        isFormData = true;
      } else {
        formData = dataToSend; // JSON if no file
        // Omit avatar field if not provided to avoid validation issues
      }

      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };
      if (isFormData) {
        config.headers['Content-Type'] = 'multipart/form-data';
      }

      const response = isFormData
        ? await api.post(`/tenants/${id}`, formData, config)
        : await api.put(`/tenants/${id}`, formData, config);

      const updatedTenant: Tenant = {
        ...response.data.tenant,
        id: response.data.tenant.id.toString(),
        propertyId: response.data.tenant.propertyId.toString(),
        unitIds: response.data.tenant.unitIds.map((id: number) => id.toString()),
        rentAmount: parseFloat(response.data.tenant.rentAmount),
        moveInDate: new Date(response.data.tenant.moveInDate),
        leaseEndDate: new Date(response.data.tenant.leaseEndDate),
      };

      setTenants((prev) =>
        prev.map((tenant) => (tenant.id === id ? updatedTenant : tenant))
      );
      toast.success('Tenant updated successfully');
      return updatedTenant; // Return the updated tenant for onSuccess callback
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update tenant');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTenant = async (id: string) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      await api.delete(`/tenants/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setTenants((prev) => prev.filter((tenant) => tenant.id !== id));
      setCollections((prev) => prev.filter((collection) => collection.tenantId !== id));
      toast.success('Tenant deleted successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete tenant');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const getUnitsByProperty = async (propertyId: string): Promise<Unit[]> => {
    try {
      const response = await api.get(`/properties/${propertyId}/units`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      return response.data.map((unit: any) => ({
        id: unit.id.toString(),
        propertyId: unit.property_id.toString(),
        unitNumber: unit.room_no,
        type: unit.type,
        rent: parseFloat(unit.rent),
        size: parseInt(unit.size),
        status: unit.status,
        description: unit.description,
        amenities: unit.amenities,
        createdAt: new Date(unit.created_at),
      }));
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load units for property');
      return [];
    }
  };

  const addUser = async (user: Omit<User, 'id' | 'createdAt'> & { password: string; password_confirmation?: string }) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      const response = await api.post(
        '/users',
        {
          name: user.name,
          email: user.email,
          username: user.username,
          password: user.password,
          password_confirmation: user.password_confirmation,
          role: user.role,
          image: user.avatar ?? 'user/default.jpg',
        },
        {
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
        }
      );

      const newUser: User = {
        ...response.data.user,
        id: response.data.user.id.toString(),
        createdAt: new Date(response.data.user.created_at),
        avatar: response.data.user.avatar,
      };

      setUsers((prev) => [...prev, newUser]);
      toast.success('User created successfully');
    } catch (error: any) {
      // toast.error(error.response?.data?.message || 'Failed to create user');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateUser = async (id: string, user: Partial<User> & { password?: string; password_confirmation?: string }) => {
    if (!user) {
      console.error('updateUser: No user data provided');
      return;
    }

    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      let formData: FormData | object;
      let isFormData = false;
      const dataToSend = {
        name: user.name,
        email: user.email,
        username: user.username,
        password: user.password,
        password_confirmation: user.password_confirmation,
        role: user.role,
      };

      if (user.avatar instanceof File) {
        formData = new FormData();
        formData.append('_method', 'PUT');
        Object.entries(dataToSend).forEach(([key, value]) => {
          if (value !== undefined) formData.append(key, value as string);
        });
        formData.append('image', user.avatar);
        isFormData = true;
      } else {
        formData = dataToSend;
      }

      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };
      if (isFormData) {
        config.headers['Content-Type'] = 'multipart/form-data';
      }

      const response = isFormData
        ? await api.post(`/users/${id}`, formData, config)
        : await api.put(`/users/${id}`, formData, config);

      const updatedUser: User = {
        ...response.data.user,
        id: response.data.user.id.toString(),
        createdAt: new Date(response.data.user.created_at),
        avatar: response.data.user.avatar,
      };

      setUsers((prev) =>
        prev.map((u) => (u.id === id ? updatedUser : u))
      );
      toast.success('User updated successfully');
    } catch (error: any) {
      console.error('Update user error:', error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Failed to update user');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteUser = async (id: string) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      await api.delete(`/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success('User deleted successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete user');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const addCollection = async (collection: Omit<Collection, 'id'>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      const response = await api.post(
        '/collections',
        {
          tenant_id: collection.tenantId,
          property_id: collection.propertyId,
          agreement_id: collection.agreementId,
          amount: collection.amount,
          due_date: collection.dueDate.toISOString().split('T')[0],
          status: collection.status,
          method: collection.method || 'neft',
          notes: collection.notes,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const newCollection: Collection = {
        id: response.data.collection.id.toString(),
        tenantId: response.data.collection.tenant_id.toString(),
        propertyId: response.data.collection.property_id.toString(),
        agreementId: response.data.collection.agreement_id?.toString(),
        amount: parseFloat(response.data.collection.amount),
        dueDate: new Date(response.data.collection.due_date),
        paidDate: response.data.collection.paid_date ? new Date(response.data.collection.paid_date) : undefined,
        status: response.data.collection.status,
        method: response.data.collection.method,
        notes: response.data.collection.notes,
      };

      setCollections((prev) => [...prev, newCollection]);
      toast.success('Collection created successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create collection');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateCollection = async (id: string, updates: Partial<Collection>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      const response = await api.put(
        `/collections/${id}`,
        {
          tenant_id: updates.tenantId,
          property_id: updates.propertyId,
          agreement_id: updates.agreementId,
          amount: updates.amount,
          due_date: updates.dueDate?.toISOString().split('T')[0],
          status: updates.status,
          method: updates.method,
          notes: updates.notes,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const updatedCollection: Collection = {
        id: response.data.collection.id.toString(),
        tenantId: response.data.collection.tenant_id.toString(),
        propertyId: response.data.collection.property_id.toString(),
        agreementId: response.data.collection.agreement_id?.toString(),
        amount: parseFloat(response.data.collection.amount),
        dueDate: new Date(response.data.collection.due_date),
        paidDate: response.data.collection.paid_date ? new Date(response.data.collection.paid_date) : undefined,
        status: response.data.collection.status,
        method: response.data.collection.method,
        notes: response.data.collection.notes,
      };

      setCollections((prev) =>
        prev.map((col) => (col.id === id ? updatedCollection : col))
      );
      toast.success('Collection updated successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update collection');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteCollection = async (id: string) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      await api.delete(`/collections/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCollections((prev) => prev.filter((col) => col.id !== id));
      toast.success('Collection deleted successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete collection');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const addTax = async (tax: Omit<Tax, 'id'>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      const response = await api.post(
        '/taxes',
        {
          propertyId: tax.propertyId,
          type: tax.type,
          amount: tax.amount,
          dueDate: tax.dueDate.toISOString().split('T')[0],
          status: tax.status,
          description: tax.description,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const newTax: Tax = {
        id: response.data.tax.id.toString(),
        propertyId: response.data.tax.propertyId.toString(),
        type: response.data.tax.type,
        amount: parseFloat(response.data.tax.amount),
        dueDate: new Date(response.data.tax.dueDate),
        paidDate: response.data.tax.paidDate ? new Date(response.data.tax.paidDate) : undefined,
        status: response.data.tax.status,
        description: response.data.tax.description,
      };

      setTaxes((prev) => [...prev, newTax]);
      toast.success('Tax created successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create tax');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateTax = async (id: string, updates: Partial<Tax>) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      const existingTax = taxes.find((tax) => String(tax.id) === String(id));
      if (!existingTax) throw new Error('Tax not found');

      const response = await api.put(
        `/taxes/${id}`,
        {
          propertyId: updates.propertyId ?? existingTax.propertyId,
          type: updates.type ?? existingTax.type,
          amount: updates.amount ?? existingTax.amount,
          dueDate: updates.dueDate?.toISOString().split('T')[0] ?? existingTax.dueDate.toISOString().split('T')[0],
          status: updates.status ?? existingTax.status,
          description: updates.description ?? existingTax.description,
          paymentMode: 'neft',
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const updatedTax: Tax = {
        id: response.data.tax.id.toString(),
        propertyId: response.data.tax.propertyId.toString(),
        type: response.data.tax.type,
        amount: parseFloat(response.data.tax.amount),
        dueDate: new Date(response.data.tax.dueDate),
        paidDate: response.data.tax.paidDate ? new Date(response.data.tax.paidDate) : undefined,
        status: response.data.tax.status,
        description: response.data.tax.description,
      };

      setTaxes((prev) =>
        prev.map((tax) => (tax.id === id ? updatedTax : tax))
      );
      toast.success('Tax updated successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update tax');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTax = async (id: string) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('User not authenticated');

      await api.delete(`/taxes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setTaxes((prev) => prev.filter((tax) => tax.id !== id));
      toast.success('Tax deleted successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete tax');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        properties,
        units,
        tenants,
        users,
        collections,
        taxes,
        currency,
        theme,
        setTheme,
        formatCurrency,
        refreshSettings,
        addProperty,
        addUnit,
        addTenant,
        addUser,
        updateUser,
        deleteUser,
        addTax,
        updateTax,
        updateTenant,
        updateProperty,
        updateUnit,
        deleteTenant,
        deleteUnit,
        deleteProperty,
        isLoading,
        getUnitsByProperty,
        addCollection,
        updateCollection,
        deleteCollection,
        deleteTax,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
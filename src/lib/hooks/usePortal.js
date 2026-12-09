import {useAuth} from '@/lib/AuthContext';
export function usePortalCustomer(){const {customerMemberships,user}=useAuth();const m=customerMemberships[0];return m?{id:m.customerId,name:m.customer.name,organizationId:m.customer.organizationId,role:m.role,email:user?.email}:null;}

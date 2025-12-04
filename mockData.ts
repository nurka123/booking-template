import { Staff, Appointment, User } from '../types';

export const STAFF_MEMBERS: Staff[] = [
  { id: 'stf_1', name: 'Dr. Elise V.', role: 'Senior Dermatologist', avatar: 'https://picsum.photos/100/100?random=10' },
  { id: 'stf_2', name: 'James W.', role: 'Master Masseur', avatar: 'https://picsum.photos/100/100?random=11' },
  { id: 'stf_3', name: 'Sophie L.', role: 'Esthetician', avatar: 'https://picsum.photos/100/100?random=12' },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt_1',
    serviceId: 'srv_01',
    staffId: 'stf_1',
    date: new Date(new Date().setHours(10, 0, 0, 0)).toISOString(), // Today 10:00
    customerName: 'Existing Client',
    customerEmail: 'client@example.com',
    status: 'confirmed',
  },
  {
    id: 'apt_2',
    serviceId: 'srv_02',
    staffId: 'stf_2',
    date: new Date(new Date().setHours(14, 0, 0, 0)).toISOString(), // Today 14:00
    customerName: 'Another Client',
    customerEmail: 'client2@example.com',
    status: 'confirmed',
  }
];

// Simulating a logged-in user state
export const CURRENT_USER: User = {
  id: 'usr_admin',
  name: 'Admin User',
  email: 'admin@lumina.com',
  role: 'admin', // Change to 'customer' to hide dashboard
  avatar: 'https://picsum.photos/100/100?random=50',
};
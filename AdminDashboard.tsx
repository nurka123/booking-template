import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Calendar } from 'lucide-react';
import { MOCK_APPOINTMENTS } from '../../services/mockData';
import { Button } from '../../components/ui/Button';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4">
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
        />
        <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            className="relative w-full max-w-5xl bg-white h-[85vh] sm:rounded-2xl shadow-2xl flex flex-col"
        >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50 sm:rounded-t-2xl">
                <div>
                    <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                        <Calendar className="text-accent" /> Appointment Manager
                    </h2>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">Admin Console</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full"><X size={20}/></button>
            </div>

            <div className="flex-1 overflow-auto p-6">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-slate-200 text-slate-500 font-medium">
                            <th className="pb-3 pl-2">Client</th>
                            <th className="pb-3">Service</th>
                            <th className="pb-3">Staff</th>
                            <th className="pb-3">Date & Time</th>
                            <th className="pb-3 text-right pr-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {MOCK_APPOINTMENTS.map(apt => (
                            <tr key={apt.id} className="group hover:bg-slate-50 transition-colors">
                                <td className="py-4 pl-2 font-medium text-slate-900">
                                    {apt.customerName}
                                    <div className="text-xs text-slate-400 font-normal">{apt.customerEmail}</div>
                                </td>
                                <td className="py-4 text-slate-600">ID: {apt.serviceId}</td>
                                <td className="py-4 text-slate-600">ID: {apt.staffId}</td>
                                <td className="py-4 text-slate-600">
                                    {new Date(apt.date).toLocaleDateString()} <br/>
                                    {new Date(apt.date).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}
                                </td>
                                <td className="py-4 text-right pr-2">
                                    <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50 hover:text-red-600">
                                        <Trash2 size={16} />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
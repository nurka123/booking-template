import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { STAFF_MEMBERS, MOCK_APPOINTMENTS } from '../../services/mockData';
import { getAvailableSlots } from '../../services/bookingLogic';
import { Service, Staff } from '../../types';
import { Button } from '../../components/ui/Button';

interface BookingWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'service' | 'staff' | 'time' | 'confirm' | 'success';

export const BookingWizard: React.FC<BookingWizardProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<Step>('service');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedSlot, setSelectedSlot] = useState<Date | null>(null);
  const [availableSlots, setAvailableSlots] = useState<Date[]>([]);
  const [loading, setLoading] = useState(false);

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setStep('service');
      setSelectedService(null);
      setSelectedStaff(null);
      setSelectedSlot(null);
    }
  }, [isOpen]);

  // Recalculate slots when date or staff changes
  useEffect(() => {
    if (step === 'time' && selectedStaff && selectedService) {
      setLoading(true);
      // Simulate API delay
      setTimeout(() => {
        const slots = getAvailableSlots(
          selectedDate,
          selectedService.durationMinutes,
          siteConfig.businessSettings.hours,
          MOCK_APPOINTMENTS,
          selectedStaff.id
        );
        setAvailableSlots(slots);
        setLoading(false);
      }, 600);
    }
  }, [selectedDate, selectedStaff, selectedService, step]);

  const handleNext = () => {
    if (step === 'service' && selectedService) setStep('staff');
    else if (step === 'staff' && selectedStaff) setStep('time');
    else if (step === 'time' && selectedSlot) setStep('confirm');
    else if (step === 'confirm') {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep('success');
        }, 1500);
    }
  };

  const handleBack = () => {
    if (step === 'staff') setStep('service');
    else if (step === 'time') setStep('staff');
    else if (step === 'confirm') setStep('time');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="bg-slate-50 border-b border-slate-100 p-6 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-serif font-bold text-primary">Book Your Appointment</h2>
              <p className="text-sm text-slate-500">Step {step === 'service' ? 1 : step === 'staff' ? 2 : step === 'time' ? 3 : 4} of 4</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
              <X size={20} className="text-slate-500" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 md:p-8 overflow-y-auto flex-1">
            
            {/* Step 1: Services */}
            {step === 'service' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                <h3 className="text-lg font-medium mb-4">Select a Treatment</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {siteConfig.services.items.map((service) => (
                    <div 
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`cursor-pointer p-4 border-2 rounded-xl transition-all flex gap-4 hover:shadow-md ${
                        selectedService?.id === service.id ? 'border-accent bg-accent/5' : 'border-slate-100'
                      }`}
                    >
                      <div className="w-16 h-16 bg-slate-200 rounded-lg overflow-hidden flex-shrink-0">
                          <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary">{service.name}</h4>
                        <p className="text-sm text-slate-500 line-clamp-2">{service.description}</p>
                        <div className="mt-2 flex items-center gap-3 text-xs font-medium text-slate-700">
                           <span className="bg-slate-100 px-2 py-1 rounded">{service.durationMinutes} min</span>
                           <span>${service.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Staff */}
            {step === 'staff' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                <h3 className="text-lg font-medium mb-4">Choose a Specialist</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {STAFF_MEMBERS.map((staff) => (
                    <div 
                      key={staff.id}
                      onClick={() => setSelectedStaff(staff)}
                      className={`cursor-pointer p-6 border-2 rounded-xl text-center transition-all hover:shadow-md ${
                        selectedStaff?.id === staff.id ? 'border-accent bg-accent/5' : 'border-slate-100'
                      }`}
                    >
                      <img src={staff.avatar} alt={staff.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
                      <h4 className="font-semibold text-primary">{staff.name}</h4>
                      <p className="text-sm text-slate-500">{staff.role}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Date & Time */}
            {step === 'time' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <Calendar size={18} /> Select Date
                  </h3>
                  {/* Simple Date Picker Simulation - In production use react-day-picker */}
                  <div className="grid grid-cols-7 gap-2 text-center">
                    {Array.from({ length: 14 }).map((_, i) => {
                      const d = new Date();
                      d.setDate(d.getDate() + i);
                      const isSelected = d.toDateString() === selectedDate.toDateString();
                      return (
                        <button 
                          key={i}
                          onClick={() => { setSelectedDate(d); setSelectedSlot(null); }}
                          className={`p-2 rounded-lg text-sm flex flex-col items-center justify-center transition-colors ${
                             isSelected ? 'bg-primary text-white' : 'hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          <span className="text-xs opacity-70">{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                          <span className="font-bold">{d.getDate()}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="flex-1 border-l border-slate-100 pl-0 md:pl-8 pt-6 md:pt-0">
                  <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <Clock size={18} /> Available Slots
                  </h3>
                  {loading ? (
                    <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>
                  ) : availableSlots.length === 0 ? (
                    <p className="text-slate-500 text-sm">No slots available for this date.</p>
                  ) : (
                    <div className="grid grid-cols-3 gap-2 max-h-60 overflow-y-auto pr-2">
                      {availableSlots.map((slot, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-2 px-1 rounded-md text-sm transition-all border ${
                            selectedSlot?.getTime() === slot.getTime() 
                              ? 'bg-accent text-white border-accent' 
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          {slot.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirm */}
            {step === 'confirm' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <h3 className="text-lg font-serif font-bold text-primary mb-4">Appointment Summary</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                      <span className="text-slate-500">Service</span>
                      <span className="font-medium">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                      <span className="text-slate-500">Specialist</span>
                      <span className="font-medium flex items-center gap-2">
                        <img src={selectedStaff?.avatar} className="w-6 h-6 rounded-full"/> {selectedStaff?.name}
                      </span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                      <span className="text-slate-500">Date & Time</span>
                      <span className="font-medium">
                        {selectedDate.toLocaleDateString()} at {selectedSlot?.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-slate-500">Total</span>
                      <span className="font-serif text-xl font-bold text-accent">${selectedService?.price}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                        <input type="text" className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-accent focus:border-transparent outline-none" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input type="email" className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-accent focus:border-transparent outline-none" placeholder="john@example.com" />
                    </div>
                </div>
              </motion.div>
            )}

            {/* Success */}
            {step === 'success' && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">Booking Confirmed!</h3>
                <p className="text-slate-500 mb-8 max-w-md mx-auto">
                    You are booked for a <strong>{selectedService?.name}</strong> with <strong>{selectedStaff?.name}</strong>. A confirmation email has been sent.
                </p>
                <Button onClick={onClose} variant="outline">Close</Button>
              </motion.div>
            )}
          </div>

          {/* Footer Controls */}
          {step !== 'success' && (
            <div className="p-6 border-t border-slate-100 flex justify-between bg-white">
              <Button 
                variant="ghost" 
                onClick={handleBack} 
                disabled={step === 'service'}
                className={step === 'service' ? 'invisible' : ''}
              >
                <ChevronLeft size={16} className="mr-1" /> Back
              </Button>
              
              <Button 
                variant={step === 'confirm' ? 'secondary' : 'primary'}
                onClick={handleNext}
                disabled={
                  (step === 'service' && !selectedService) ||
                  (step === 'staff' && !selectedStaff) ||
                  (step === 'time' && !selectedSlot) ||
                  loading
                }
                isLoading={loading}
              >
                {step === 'confirm' ? 'Confirm Booking' : 'Next Step'} 
                {step !== 'confirm' && <ChevronRight size={16} className="ml-1" />}
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
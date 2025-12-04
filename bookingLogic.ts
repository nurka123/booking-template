import { BusinessHours, Appointment, Service } from '../types';

/**
 * Generates available time slots for a specific date, service duration, and staff member.
 * It filters out times that overlap with existing appointments.
 */
export const getAvailableSlots = (
  date: Date,
  serviceDuration: number,
  businessHours: BusinessHours,
  existingAppointments: Appointment[],
  staffId: string
): Date[] => {
  const slots: Date[] = [];
  const startHour = parseInt(businessHours.start.split(':')[0], 10);
  const startMin = parseInt(businessHours.start.split(':')[1], 10);
  const endHour = parseInt(businessHours.end.split(':')[0], 10);
  const endMin = parseInt(businessHours.end.split(':')[1], 10);

  // Create start and end times for the business day
  const dayStart = new Date(date);
  dayStart.setHours(startHour, startMin, 0, 0);

  const dayEnd = new Date(date);
  dayEnd.setHours(endHour, endMin, 0, 0);

  // Check if business is open on this day of week
  if (!businessHours.days.includes(date.getDay())) {
    return [];
  }

  // Iterate in 30-minute intervals (or whatever granularity desired)
  const incrementMinutes = 30;
  let currentSlot = new Date(dayStart);

  while (currentSlot.getTime() + serviceDuration * 60000 <= dayEnd.getTime()) {
    const slotEnd = new Date(currentSlot.getTime() + serviceDuration * 60000);
    
    // Check for collisions
    const isBooked = existingAppointments.some((apt) => {
      // Filter by staff
      if (apt.staffId !== staffId) return false;
      
      const aptStart = new Date(apt.date);
      // We need to know the duration of the existing appointment to calculate its end.
      // For this mock, we'll assume a standard 60 min if we can't look up service, 
      // but in real app we'd join Service data.
      // Ideally, Appointment object should store start AND end, or duration.
      // Let's assume standard 60 mins for collision mock if not strictly mapped.
      const aptEnd = new Date(aptStart.getTime() + 60 * 60000); 

      // Overlap logic: (StartA < EndB) and (EndA > StartB)
      return currentSlot < aptEnd && slotEnd > aptStart;
    });

    if (!isBooked) {
      slots.push(new Date(currentSlot));
    }

    // Advance cursor
    currentSlot = new Date(currentSlot.getTime() + incrementMinutes * 60000);
  }

  return slots;
};
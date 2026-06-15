import { MenuItem } from './types';
import { restaurantInfo } from './data';

export function formatPrice(price: number): string {
  return `${price.toFixed(2).replace('.', ',')}€`;
}

// Convert "10:00" to minutes since midnight
function timeToMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

export function getIsOpenStatus(): { isOpen: boolean; nextStatusTime?: string; scheduleMsg: string } {
  const now = new Date();
  
  // Get day of week in Portuguese
  const daysMap = [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado'
  ];
  
  const currentDayName = daysMap[now.getDay()];
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  const todayHours = restaurantInfo.hours[currentDayName];
  if (!todayHours || todayHours.closed) {
    return { isOpen: false, scheduleMsg: 'Fechado hoje' };
  }
  
  const openMin = timeToMinutes(todayHours.open);
  let closeMin = timeToMinutes(todayHours.close);
  
  // Handle Saturday midnight (00:00) which is 24 * 60 minutes
  if (todayHours.close === '00:00') {
    closeMin = 24 * 60;
  }
  
  const isOpen = currentMinutes >= openMin && currentMinutes < closeMin;
  
  return {
    isOpen,
    scheduleMsg: `Hoje (${currentDayName}): ${todayHours.open} - ${todayHours.close}`
  };
}

export function getDayNamePortuguese(dayIndex: number): string {
  const days = [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado'
  ];
  return days[dayIndex];
}

import { Calendar as CalendarIcon, Download } from 'lucide-react';
import { downloadICSFile, generateGoogleCalendarLink } from '../../utils/calendar';
import type { Event } from '../../types';
import './Calendar.css';

interface CalendarProps {
  event: Event;
}

const Calendar = ({ event }: CalendarProps) => {
  const handleGoogleCalendar = () => {
    const link = generateGoogleCalendarLink(event);
    window.open(link, '_blank');
  };

  const handleDownloadICS = () => {
    downloadICSFile(event);
  };

  return (
    <div className="calendar-export-container">
      <button className="calendar-button" onClick={handleGoogleCalendar}>
        <CalendarIcon size={18} />
        Google Calendar
      </button>
      <button className="calendar-button" onClick={handleDownloadICS}>
        <Download size={18} />
        Télécharger (.ics)
      </button>
    </div>
  );
};

export default Calendar;


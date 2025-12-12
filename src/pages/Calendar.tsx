import { Calendar as CalendarIcon, Plus } from 'lucide-react';
import { Card } from '../components/Card';

export const Calendar = () => {
  const events = [
    { id: 1, title: 'Property Viewing', time: '10:00 AM', date: '2024-11-18', color: 'blue' },
    { id: 2, title: 'Client Meeting', time: '2:00 PM', date: '2024-11-18', color: 'green' },
    { id: 3, title: 'Team Standup', time: '9:00 AM', date: '2024-11-19', color: 'purple' },
    { id: 4, title: 'Contract Signing', time: '3:30 PM', date: '2024-11-20', color: 'orange' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Calendar</h1>
          <p className="text-secondary mt-1">Manage your schedule and events</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          <span>Add Event</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="aspect-[16/10] bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <CalendarIcon size={64} className="mx-auto mb-4 text-blue-500" />
              <p className="text-lg font-semibold text-primary">Calendar View</p>
              <p className="text-sm text-secondary mt-2">Full calendar integration coming soon</p>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-primary mb-6">Upcoming Events</h2>
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="p-4 border border-custom rounded-lg hover:shadow-custom-md transition-all cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full bg-${event.color}-500 mt-2`}></div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-primary">{event.title}</h3>
                    <p className="text-sm text-secondary mt-1">{event.time}</p>
                    <p className="text-xs text-tertiary mt-1">{event.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

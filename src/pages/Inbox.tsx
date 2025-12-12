import { Mail, Star, Send, Trash2, Archive } from 'lucide-react';
import { Card } from '../components/Card';

export const Inbox = () => {
  const messages = [
    { id: 1, from: 'Sarah Mitchell', subject: 'Property Inquiry - Luxury Villa', preview: 'Hi, I am interested in viewing the luxury villa...', time: '10:30 AM', unread: true },
    { id: 2, from: 'Michael Chen', subject: 'Contract Documents', preview: 'Please find attached the signed contract documents...', time: '9:15 AM', unread: true },
    { id: 3, from: 'Emily Rodriguez', subject: 'Meeting Confirmation', preview: 'Looking forward to our meeting tomorrow at 2 PM...', time: 'Yesterday', unread: false },
    { id: 4, from: 'David Thompson', subject: 'Payment Received', preview: 'Thank you for your payment. Your transaction...', time: 'Nov 16', unread: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Inbox</h1>
          <p className="text-secondary mt-1">Manage your messages and communications</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Send size={18} />
          <span>Compose</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card padding="sm" className="lg:col-span-1 h-fit">
          <nav className="space-y-1">
            <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-blue-500 text-white">
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span className="font-medium">Inbox</span>
              </div>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">24</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-secondary hover:bg-tertiary hover:text-primary transition-all">
              <Star size={18} />
              <span className="font-medium">Starred</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-secondary hover:bg-tertiary hover:text-primary transition-all">
              <Send size={18} />
              <span className="font-medium">Sent</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-secondary hover:bg-tertiary hover:text-primary transition-all">
              <Archive size={18} />
              <span className="font-medium">Archive</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-secondary hover:bg-tertiary hover:text-primary transition-all">
              <Trash2 size={18} />
              <span className="font-medium">Trash</span>
            </button>
          </nav>
        </Card>

        <Card className="lg:col-span-3">
          <div className="divide-y divide-custom">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`p-4 hover:bg-secondary transition-colors cursor-pointer ${
                  message.unread ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}>
                    {message.from.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-semibold text-primary ${message.unread ? 'font-bold' : ''}`}>
                        {message.from}
                      </h3>
                      <span className="text-xs text-tertiary">{message.time}</span>
                    </div>
                    <p className={`text-sm mb-1 ${message.unread ? 'font-semibold text-primary' : 'text-secondary'}`}>
                      {message.subject}
                    </p>
                    <p className="text-sm text-tertiary truncate">{message.preview}</p>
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

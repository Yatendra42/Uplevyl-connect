import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  image: string;
  type?: 'online' | 'in-person';
  theme?: 'light' | 'dark';
}

export function EventCard({ title, date, time, location, attendees, image, type = 'in-person', theme = 'dark' }: EventCardProps) {
  const isDark = theme === 'dark';
  
  return (
    <div className={`${
      isDark ? 'bg-[#1a1a1a] border-[#2a2a2a]' : 'bg-white border-gray-200'
    } rounded-xl overflow-hidden border hover:border-orange-500/30 transition-all group`}>
      {/* Image with overlay */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Event type badge */}
        <div className="absolute top-3 right-3">
          <div className={`px-3 py-1.5 rounded-full text-xs backdrop-blur-sm ${
            type === 'online' 
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
              : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
          }`}>
            {type === 'online' ? '🌐 Online' : '📍 In-Person'}
          </div>
        </div>
        
        {/* Date on image */}
        <div className="absolute top-3 left-3 bg-white/10 backdrop-blur-md px-3 py-2 rounded-lg text-center">
          <div className="text-orange-400 text-xs uppercase tracking-wide">{date.split(' ')[0]}</div>
          <div className="text-white text-2xl leading-none">{date.split(' ')[1]}</div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <h3 className={`${isDark ? 'text-white' : 'text-gray-900'} mb-3`}>{title}</h3>
        
        <div className="space-y-2 mb-4">
          <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <Clock size={16} className="text-orange-500" />
            <span>{time}</span>
          </div>
          <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <MapPin size={16} className="text-orange-500" />
            <span className="line-clamp-1">{location}</span>
          </div>
          <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <Users size={16} className="text-orange-500" />
            <span>{attendees} attending</span>
          </div>
        </div>
        
        <button className="w-full py-2.5 bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white rounded-lg transition-colors">
          RSVP Event
        </button>
      </div>
    </div>
  );
}
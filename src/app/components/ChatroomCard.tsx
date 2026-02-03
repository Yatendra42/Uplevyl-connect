import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Users, MessageCircle } from 'lucide-react';

interface ChatroomCardProps {
  title: string;
  description: string;
  members: number;
  messages: number;
  image: string;
  isActive?: boolean;
  theme?: 'light' | 'dark';
}

export function ChatroomCard({ title, description, members, messages, image, isActive, theme = 'dark' }: ChatroomCardProps) {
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
        
        {/* Active indicator */}
        {isActive && (
          <div className="absolute top-3 right-3 flex items-center gap-2 bg-green-500/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-green-400 text-xs">Active Now</span>
          </div>
        )}
        
        {/* Stats on image */}
        <div className="absolute bottom-3 left-3 flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-white/90 text-sm">
            <Users size={16} />
            <span>{members}</span>
          </div>
          <div className="flex items-center gap-1.5 text-white/90 text-sm">
            <MessageCircle size={16} />
            <span>{messages}</span>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <h3 className={`${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>{title}</h3>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm mb-4 line-clamp-2`}>{description}</p>
        
        <button className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors">
          Join Chatroom
        </button>
      </div>
    </div>
  );
}
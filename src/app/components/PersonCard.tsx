import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface PersonCardProps {
  name: string;
  role: string;
  avatar: string;
  onConnect?: () => void;
  theme?: 'light' | 'dark';
}

export function PersonCard({ name, role, avatar, onConnect, theme = 'dark' }: PersonCardProps) {
  const isDark = theme === 'dark';
  
  return (
    <div className={`${
      isDark ? 'bg-[#1a1a1a] border-[#2a2a2a]' : 'bg-white border-gray-200'
    } rounded-xl p-6 border hover:border-orange-500/30 transition-all flex flex-col items-center`}>
      {/* Avatar */}
      <div className={`w-20 h-20 rounded-full overflow-hidden mb-4 ring-2 ${
        isDark ? 'ring-[#2a2a2a]' : 'ring-gray-200'
      }`}>
        <ImageWithFallback
          src={avatar}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Name & Role */}
      <h4 className={`${isDark ? 'text-white' : 'text-gray-900'} text-center mb-1`}>{name}</h4>
      <p className={`${isDark ? 'text-gray-500' : 'text-gray-600'} text-sm text-center mb-4`}>{role}</p>
      
      {/* Connect Button */}
      <button 
        onClick={onConnect}
        className="w-full py-2 bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white rounded-lg transition-colors"
      >
        + Connect
      </button>
    </div>
  );
}
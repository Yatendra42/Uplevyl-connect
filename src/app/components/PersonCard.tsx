import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface PersonCardProps {
  name: string;
  role: string;
  avatar: string;
  onConnect?: () => void;
}

export function PersonCard({ name, role, avatar, onConnect }: PersonCardProps) {
  return (
    <div className="bg-[#1a1a1a] rounded-xl p-6 border border-[#2a2a2a] hover:border-orange-500/30 transition-all flex flex-col items-center">
      {/* Avatar */}
      <div className="w-20 h-20 rounded-full overflow-hidden mb-4 ring-2 ring-[#2a2a2a]">
        <ImageWithFallback
          src={avatar}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Name & Role */}
      <h4 className="text-white text-center mb-1">{name}</h4>
      <p className="text-gray-500 text-sm text-center mb-4">{role}</p>
      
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

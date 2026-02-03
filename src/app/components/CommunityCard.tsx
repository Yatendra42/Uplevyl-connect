import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface CommunityCardProps {
  title: string;
  category: string;
  categoryIcon?: string;
  members: number;
  image: string;
  onJoin?: () => void;
  theme?: 'light' | 'dark';
}

export function CommunityCard({ title, category, categoryIcon, members, image, onJoin, theme = 'dark' }: CommunityCardProps) {
  const isDark = theme === 'dark';
  
  return (
    <div className={`${
      isDark ? 'bg-[#1a1a1a] border-[#2a2a2a]' : 'bg-white border-gray-200'
    } rounded-xl overflow-hidden border hover:border-orange-500/30 transition-all group`}>
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      {/* Content */}
      <div className="p-4">
        <h3 className={`${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>{title}</h3>
        
        <div className="flex items-center gap-2 mb-4">
          {categoryIcon && <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{categoryIcon}</span>}
          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{category}</span>
          <span className={`text-sm ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>•</span>
          <span className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{members} members</span>
        </div>
        
        <button 
          onClick={onJoin}
          className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors"
        >
          Join Community
        </button>
      </div>
    </div>
  );
}
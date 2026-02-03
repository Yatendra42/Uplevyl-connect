import { Home, Users, Compass, Star, Settings, MessageCircle, User, Bookmark, Palette, Sun, Moon } from 'lucide-react';

interface NavItem {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  page?: string;
}

interface NavigationSidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

const navItems: NavItem[] = [
  { icon: Home, label: 'Home', page: 'home' },
  { icon: Users, label: 'Networks', page: 'networks' },
  { icon: Compass, label: 'Explore', page: 'explore' },
  { icon: Star, label: 'Favorites', page: 'favorites' },
  { icon: MessageCircle, label: 'Chats', page: 'chats' },
  { icon: User, label: 'Profile', page: 'profile' },
  { icon: Bookmark, label: 'Saved', page: 'saved' },
  { icon: Palette, label: 'Design System', page: 'design-system' },
  { icon: Settings, label: 'Settings', page: 'settings' }
];

export function NavigationSidebar({ currentPage, onNavigate, theme, onThemeToggle }: NavigationSidebarProps) {
  const isDark = theme === 'dark';

  return (
    <aside className={`fixed left-0 top-0 h-screen w-64 ${isDark ? 'bg-[#0a0a0a] border-[#1f1f1f]' : 'bg-white border-gray-200'
      } border-r flex flex-col py-6 px-4`}>
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 " >
          <svg xmlns="http://www.w3.org/2000/svg" width="37" height="36" viewBox="0 0 37 36" fill="none">
            <g clip-path="url(#clip0_11728_142)">
              <path d="M20 12H5C2.51472 12 0.5 14.0147 0.5 16.5V31.5C0.5 33.9853 2.51472 36 5 36H20C22.4853 36 24.5 33.9853 24.5 31.5V16.5C24.5 14.0147 22.4853 12 20 12Z" fill="url(#paint0_linear_11728_142)" fill-opacity="0.4" />
              <path d="M26 6H11C8.51472 6 6.5 8.01472 6.5 10.5V25.5C6.5 27.9853 8.51472 30 11 30H26C28.4853 30 30.5 27.9853 30.5 25.5V10.5C30.5 8.01472 28.4853 6 26 6Z" fill="url(#paint1_linear_11728_142)" fill-opacity="0.6" />
              <path d="M32 0H17C14.5147 0 12.5 2.01472 12.5 4.5V19.5C12.5 21.9853 14.5147 24 17 24H32C34.4853 24 36.5 21.9853 36.5 19.5V4.5C36.5 2.01472 34.4853 0 32 0Z" fill="url(#paint2_linear_11728_142)" />
            </g>
            <defs>
              <linearGradient id="paint0_linear_11728_142" x1="0.5" y1="36" x2="29.1046" y2="36" gradientUnits="userSpaceOnUse">
                <stop stop-color="#F50157" />
                <stop offset="0.735577" stop-color="#FFDA00" />
              </linearGradient>
              <linearGradient id="paint1_linear_11728_142" x1="6.5" y1="30" x2="35.1046" y2="30" gradientUnits="userSpaceOnUse">
                <stop stop-color="#F50157" />
                <stop offset="0.735577" stop-color="#FFDA00" />
              </linearGradient>
              <linearGradient id="paint2_linear_11728_142" x1="12.5" y1="24" x2="41.1046" y2="24" gradientUnits="userSpaceOnUse">
                <stop stop-color="#F50157" />
                <stop offset="0.735577" stop-color="#FFDA00" />
              </linearGradient>
              <clipPath id="clip0_11728_142">
                <rect width="36" height="36" fill="white" transform="translate(0.5)" />
              </clipPath>
            </defs>
          </svg>
        </div>
        <span className={`text-xl ${isDark ? 'text-white' : 'text-gray-900'} `}>Uplevyl</span>
      </div>

      {/* Navigation Items */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = currentPage === item.page;
          return (
            <button
              key={item.label}
              onClick={() => item.page && onNavigate(item.page)}
              className={`w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${isActive
                ? 'bg-orange-500/20 text-orange-500'
                : isDark
                  ? 'text-gray-400 hover:text-white hover:bg-white/5'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <button
        onClick={onThemeToggle}
        className={`w-full px-4 py-3 mb-4 rounded-lg flex items-center gap-3 transition-colors ${isDark
          ? 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
          : 'bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200'
          }`}
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
        <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
      </button>

      {/* User Profile at Bottom */}
      <div className={`flex items-center gap-3 p-3 border-t ${isDark ? 'border-[#1f1f1f]' : 'border-gray-200'
        }`}>
        <div className="w-10 h-10 rounded-full " >
          <img src="https://images.unsplash.com/photo-1672685667592-0392f458f46f" alt="" className='w-full h-full rounded-full' />
        </div>
        <div className="flex-1 min-w-0">
          <div className={`text-sm truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>Yatendra Jain</div>
          <div className={`text-xs truncate ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>yjain@uplevyl.com</div>
        </div>
      </div>
    </aside>
  );
}
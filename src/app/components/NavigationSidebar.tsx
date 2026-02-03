import {
  Home,
  Users,
  Compass,
  Star,
  Settings,
  MessageCircle,
  User,
  Bookmark,
} from "lucide-react";

interface NavItem {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}

const navItems: NavItem[] = [
  { icon: Home, label: "Home" },
  { icon: Users, label: "Networks", active: true },
  { icon: Compass, label: "Explore" },
  { icon: Star, label: "Favorites" },
  { icon: MessageCircle, label: "Chats" },
  { icon: User, label: "Profile" },
  { icon: Bookmark, label: "Saved" },
  { icon: Settings, label: "Settings" },
];

export function NavigationSidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0a0a0a] border-r border-[#1f1f1f] flex flex-col py-6 px-4">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 px-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="37"
          height="36"
          viewBox="0 0 37 36"
          fill="none"
        >
          <g clip-path="url(#clip0_11728_142)">
            <path
              d="M20 12H5C2.51472 12 0.5 14.0147 0.5 16.5V31.5C0.5 33.9853 2.51472 36 5 36H20C22.4853 36 24.5 33.9853 24.5 31.5V16.5C24.5 14.0147 22.4853 12 20 12Z"
              fill="url(#paint0_linear_11728_142)"
              fill-opacity="0.4"
            ></path>
            <path
              d="M26 6H11C8.51472 6 6.5 8.01472 6.5 10.5V25.5C6.5 27.9853 8.51472 30 11 30H26C28.4853 30 30.5 27.9853 30.5 25.5V10.5C30.5 8.01472 28.4853 6 26 6Z"
              fill="url(#paint1_linear_11728_142)"
              fill-opacity="0.6"
            ></path>
            <path
              d="M32 0H17C14.5147 0 12.5 2.01472 12.5 4.5V19.5C12.5 21.9853 14.5147 24 17 24H32C34.4853 24 36.5 21.9853 36.5 19.5V4.5C36.5 2.01472 34.4853 0 32 0Z"
              fill="url(#paint2_linear_11728_142)"
            ></path>
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_11728_142"
              x1="0.5"
              y1="36"
              x2="29.1046"
              y2="36"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#F50157"></stop>
              <stop
                offset="0.735577"
                stop-color="#FFDA00"
              ></stop>
            </linearGradient>
            <linearGradient
              id="paint1_linear_11728_142"
              x1="6.5"
              y1="30"
              x2="35.1046"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#F50157"></stop>
              <stop
                offset="0.735577"
                stop-color="#FFDA00"
              ></stop>
            </linearGradient>
            <linearGradient
              id="paint2_linear_11728_142"
              x1="12.5"
              y1="24"
              x2="41.1046"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#F50157"></stop>
              <stop
                offset="0.735577"
                stop-color="#FFDA00"
              ></stop>
            </linearGradient>
            <clipPath id="clip0_11728_142">
              <rect
                width="36"
                height="36"
                fill="white"
                transform="translate(0.5)"
              ></rect>
            </clipPath>
          </defs>
        </svg>
        <span className="text-xl">Uplevyl</span>
      </div>

      {/* Navigation Items */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
              item.active
                ? "bg-orange-500/20 text-orange-500"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* User Profile at Bottom */}
      <div className="flex items-center gap-3 p-3 border-t border-[#1f1f1f] mt-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500">
          <img
            src="https://images.unsplash.com/photo-1672685667592-0392f458f46f"
            className="w-10 h-10 rounded-full"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm text-white truncate">
            Yatendra Jain
          </div>
          <div className="text-xs text-gray-500 truncate">
            yjain@uplevyl.com
          </div>
        </div>
      </div>
    </aside>
  );
}
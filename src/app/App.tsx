import {
  Search,
  SlidersHorizontal,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { NavigationSidebar } from "@/app/components/NavigationSidebar";
import { CommunityCard } from "@/app/components/CommunityCard";
import { PersonCard } from "@/app/components/PersonCard";
import { ChatroomCard } from "@/app/components/ChatroomCard";
import { EventCard } from "@/app/components/EventCard";
import DesignSystem from "@/app/DesignSystem";

const featuredCommunities = [
  {
    id: 1,
    title: "Book & Media Discussions",
    category: "Literature & Arts",
    categoryIcon: "📚",
    members: 4,
    image:
      "https://images.unsplash.com/photo-1596123068611-c89d922a0f0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHN0YWNrZWQlMjBkZXNrfGVufDF8fHx8MTc3MDE0NjE4MXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    title: "Climate & Sustainability",
    category: "Environment",
    categoryIcon: "🌍",
    members: 68,
    image:
      "https://images.unsplash.com/photo-1628206554160-63e8c921e398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHJlbmV3YWJsZSUyMGVuZXJneXxlbnwxfHx8fDE3NzAxMDk3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    title: "Career Growth & Development",
    category: "Professional",
    categoryIcon: "💼",
    members: 100,
    image:
      "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3MDEzNDc3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const allCommunities = [
  {
    id: 1,
    title: "Book & Media Discussions",
    category: "Literature",
    members: 87,
    image:
      "https://images.unsplash.com/photo-1596123068611-c89d922a0f0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHN0YWNrZWQlMjBkZXNrfGVufDF8fHx8MTc3MDE0NjE4MXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    title: "Climate & Sustainability",
    category: "Environment",
    members: 156,
    image:
      "https://images.unsplash.com/photo-1628206554160-63e8c921e398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHJlbmV3YWJsZSUyMGVuZXJneXxlbnwxfHx8fDE3NzAxMDk3ODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    title: "Career Growth & Development",
    category: "Professional",
    members: 234,
    image:
      "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3MDEzNDc3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    title: "Technology & Innovation",
    category: "Tech",
    members: 342,
    image:
      "https://images.unsplash.com/photo-1751379664084-75e47f5b1b0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGZ1dHVyZXxlbnwxfHx8fDE3NzAwOTAwMTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    title: "Health & Wellness",
    category: "Lifestyle",
    members: 198,
    image:
      "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwd2VsbG5lc3MlMjBmaXRuZXNzfGVufDF8fHx8MTc3MDA5MzE4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 6,
    title: "Creative Arts & Design",
    category: "Arts",
    members: 276,
    image:
      "https://images.unsplash.com/photo-1623255820700-b6d045c6b0a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBzdHVkaW8lMjBwYWludGluZyUyMGRlc2lnbnxlbnwxfHx8fDE3NzAwOTU3MTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 7,
    title: "Food & Culinary Arts",
    category: "Lifestyle",
    members: 421,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwY29va2luZyUyMGN1bGluYXJ5fGVufDF8fHx8MTc3MDEwMDUyNnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 8,
    title: "Entrepreneurship & Startups",
    category: "Business",
    members: 189,
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRyZXByZW5ldXIlMjBzdGFydHVwJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzcwMTA1OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const people = [
  {
    id: 1,
    name: 'Cognito Anderson',
    role: 'UX & Product Design',
    avatar: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzAwNjg5NjR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'Sarah Thompson',
    role: 'Technology & Innovation',
    avatar: 'https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDEyODg3MXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'Krishna Yadav',
    role: 'Business Development',
    avatar: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlcnNvbiUyMGhlYWRzaG90fGVufDF8fHx8MTc3MDA1Njc2NXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'Kierass Addid',
    role: 'Administration & Management',
    avatar: 'https://images.unsplash.com/photo-1718179804654-7c3720b78e67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDA4OTk1NXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 5,
    name: 'Marcus Chen',
    role: 'Creative Design',
    avatar: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzAwNjg5NjR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    name: 'Elena Rodriguez',
    role: 'Marketing & Branding',
    avatar: 'https://images.unsplash.com/photo-1649589244330-09ca58e4fa64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDEyODg3MXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 7,
    name: 'James Wilson',
    role: 'Business Strategy',
    avatar: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlcnNvbiUyMGhlYWRzaG90fGVufDF8fHx8MTc3MDA1Njc2NXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 8,
    name: 'Priya Sharma',
    role: 'Healthcare & Wellness',
    avatar: 'https://images.unsplash.com/photo-1718179804654-7c3720b78e67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDA4OTk1NXww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

const chatrooms = [
  {
    id: 1,
    title: 'Design Thinking Workshop',
    description: 'Join fellow designers to discuss latest UX trends, share portfolio tips, and collaborate on design challenges.',
    members: 342,
    messages: 1520,
    image: 'https://images.unsplash.com/photo-1626108862021-d6a7af6521b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm91cCUyMGNoYXQlMjBkaXNjdXNzaW9uJTIwcGVvcGxlfGVufDF8fHx8MTc3MDE0Nzk4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    isActive: true
  },
  {
    id: 2,
    title: 'Tech Career Mentorship',
    description: 'Connect with industry professionals for career advice, interview preparation, and tech industry insights.',
    members: 567,
    messages: 2834,
    image: 'https://images.unsplash.com/photo-1716703434683-9aff1f8ffea4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWV0aW5nJTIwcm9vbSUyMGRpc2N1c3Npb258ZW58MXx8fHwxNzcwMTQ3OTkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    isActive: true
  },
  {
    id: 3,
    title: 'Startup Founders Circle',
    description: 'A space for entrepreneurs to share experiences, discuss funding strategies, and build meaningful connections.',
    members: 234,
    messages: 987,
    image: 'https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nJTIwb2ZmaWNlfGVufDF8fHx8MTc3MDEzNDc3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    isActive: false
  },
  {
    id: 4,
    title: 'Creative Writers Hub',
    description: 'Share your stories, get feedback on your writing, and participate in weekly writing challenges with fellow authors.',
    members: 189,
    messages: 756,
    image: 'https://images.unsplash.com/photo-1596123068611-c89d922a0f0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMHN0YWNrZWQlMjBkZXNrfGVufDF8fHx8MTc3MDE0NjE4MXww&ixlib=rb-4.1.0&q=80&w=1080',
    isActive: false
  }
];

const events = [
  {
    id: 1,
    title: 'Tech Innovation Summit 2026',
    date: 'Mar 15',
    time: '9:00 AM - 5:00 PM EST',
    location: 'San Francisco Convention Center',
    attendees: 1250,
    image: 'https://images.unsplash.com/photo-1762968269894-1d7e1ce8894e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwZXZlbnQlMjBzdGFnZXxlbnwxfHx8fDE3NzAxNDc5OTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    type: 'in-person' as const
  },
  {
    id: 2,
    title: 'Global Virtual Networking Mixer',
    date: 'Feb 28',
    time: '6:00 PM - 8:00 PM GMT',
    location: 'Zoom Virtual Event',
    attendees: 890,
    image: 'https://images.unsplash.com/photo-1675716921224-e087a0cca69a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JraW5nJTIwZXZlbnQlMjBidXNpbmVzc3xlbnwxfHx8fDE3NzAxNDc5OTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    type: 'online' as const
  },
  {
    id: 3,
    title: 'Product Design Workshop',
    date: 'Mar 22',
    time: '2:00 PM - 4:00 PM PST',
    location: 'Google Meet',
    attendees: 456,
    image: 'https://images.unsplash.com/photo-1728933102332-a4f1a281a621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMHNlbWluYXIlMjBwZW9wbGV8ZW58MXx8fHwxNzcwMTQ3OTkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    type: 'online' as const
  },
  {
    id: 4,
    title: 'Music & Arts Festival',
    date: 'Apr 10',
    time: '12:00 PM - 11:00 PM',
    location: 'Central Park, New York',
    attendees: 3500,
    image: 'https://images.unsplash.com/photo-1669670617524-5f08060c8dcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwZXZlbnQlMjBjcm93ZHxlbnwxfHx8fDE3NzAxNDc5OTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    type: 'in-person' as const
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('networks');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const handleThemeToggle = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const isDark = theme === 'dark';

  if (currentPage === 'design-system') {
    return <DesignSystem theme={theme} onBack={() => setCurrentPage('networks')} />;
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#0f0f0f] text-white' : 'bg-gray-50 text-gray-900'}`}>
      <NavigationSidebar 
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        theme={theme}
        onThemeToggle={handleThemeToggle}
      />

      {/* Main Content */}
      <main className="ml-64 px-8 py-8">
        {/* Search Bar */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 relative">
            <Search
              className={`absolute left-4 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}
              size={20}
            />
            <input
              type="text"
              placeholder="Search people, communities, or topics..."
              className={`w-full ${
                isDark 
                  ? 'bg-[#1a1a1a] border-[#2a2a2a] text-gray-300 placeholder:text-gray-600 focus:border-orange-500/50' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-orange-500'
              } border rounded-lg pl-12 pr-4 py-3 focus:outline-none`}
            />
          </div>
          <button className={`px-5 py-3 ${
            isDark 
              ? 'bg-[#1a1a1a] border-[#2a2a2a] hover:border-orange-500/50' 
              : 'bg-white border-gray-300 hover:border-orange-500'
          } border rounded-lg transition-colors flex items-center gap-2`}>
            <SlidersHorizontal size={20} />
            <span>Filters</span>
          </button>
        </div>

        {/* Featured Communities */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-orange-500/20 text-orange-500 text-sm rounded-full uppercase tracking-wide">
                Featured
              </span>
              <h2 className="text-2xl">Communities</h2>
            </div>
            <button className="flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors">
              View All
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCommunities.map((community) => (
              <CommunityCard
                key={community.id}
                title={community.title}
                category={community.category}
                categoryIcon={community.categoryIcon}
                members={community.members}
                image={community.image}
                theme={theme}
              />
            ))}
          </div>
        </section>

        {/* Discover People */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl">Discover People</h2>
            <button className="flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors">
              View All
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {people.map((person) => (
              <PersonCard
                key={person.id}
                name={person.name}
                role={person.role}
                avatar={person.avatar}
                theme={theme}
              />
            ))}
          </div>
        </section>

        {/* All Communities */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl">All Communities</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allCommunities.map((community) => (
              <CommunityCard
                key={community.id}
                title={community.title}
                category={community.category}
                members={community.members}
                image={community.image}
                theme={theme}
              />
            ))}
          </div>
        </section>

        {/* Chatrooms */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl">Active Chatrooms</h2>
            <button className="flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors">
              View All
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {chatrooms.map((chatroom) => (
              <ChatroomCard
                key={chatroom.id}
                title={chatroom.title}
                description={chatroom.description}
                members={chatroom.members}
                messages={chatroom.messages}
                image={chatroom.image}
                isActive={chatroom.isActive}
                theme={theme}
              />
            ))}
          </div>
        </section>

        {/* Events */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl">Upcoming Events</h2>
            <button className="flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors">
              View All
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {events.map((event) => (
              <EventCard
                key={event.id}
                title={event.title}
                date={event.date}
                time={event.time}
                location={event.location}
                attendees={event.attendees}
                image={event.image}
                type={event.type}
                theme={theme}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

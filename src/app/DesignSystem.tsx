import { Check, X, AlertCircle, Info, Star, User, ArrowLeft } from 'lucide-react';

interface DesignSystemProps {
  theme?: 'light' | 'dark';
  onBack: () => void;
}

export default function DesignSystem({ theme = 'dark', onBack }: DesignSystemProps) {
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#0f0f0f] text-white' : 'bg-gray-50 text-gray-900'} p-8`}>
      {/* Back Button */}
      <button
        onClick={onBack}
        className={`fixed top-6 left-6 z-50 px-4 py-2 ${
          isDark 
            ? 'bg-[#1a1a1a] border-[#2a2a2a] hover:border-orange-500/50' 
            : 'bg-white border-gray-300 hover:border-orange-500'
        } border rounded-lg transition-colors text-sm flex items-center gap-2`}
      >
        <ArrowLeft size={16} />
        Back to App
      </button>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl mb-2">Design System</h1>
          <p className="text-gray-400">
            A comprehensive guide to the design tokens, typography, and components used in the Connect platform.
          </p>
        </header>

        {/* Colors Section */}
        <section className="mb-16">
          <h2 className="text-3xl mb-8">Colors</h2>
          
          {/* Background Colors */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Background Colors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <div className="h-24 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg"></div>
                <div className="text-sm">
                  <div className="text-white">Page Background</div>
                  <div className="text-gray-500 font-mono">#0f0f0f</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-24 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg"></div>
                <div className="text-sm">
                  <div className="text-white">Card Background</div>
                  <div className="text-gray-500 font-mono">#1a1a1a</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-24 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg"></div>
                <div className="text-sm">
                  <div className="text-white">Sidebar Background</div>
                  <div className="text-gray-500 font-mono">#0a0a0a</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-24 bg-[#2a2a2a] border border-[#2a2a2a] rounded-lg"></div>
                <div className="text-sm">
                  <div className="text-white">Muted/Subtle</div>
                  <div className="text-gray-500 font-mono">#2a2a2a</div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Colors */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Text Colors</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#2a2a2a]">
                <div className="text-white text-2xl mb-2">Primary Text</div>
                <div className="text-gray-500 font-mono text-sm">#ffffff</div>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#2a2a2a]">
                <div className="text-gray-400 text-2xl mb-2">Secondary Text</div>
                <div className="text-gray-500 font-mono text-sm">#9ca3af</div>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg border border-[#2a2a2a]">
                <div className="text-gray-600 text-2xl mb-2">Muted/Disabled</div>
                <div className="text-gray-500 font-mono text-sm">#4b5563</div>
              </div>
            </div>
          </div>

          {/* Border Colors */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Border Colors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] p-6 rounded-lg border-2 border-[#2a2a2a]">
                <div className="text-white mb-2">Default Border</div>
                <div className="text-gray-500 font-mono text-sm">#2a2a2a</div>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-lg border-2 border-[#3f3f3f]">
                <div className="text-white mb-2">Strong Border</div>
                <div className="text-gray-500 font-mono text-sm">#3f3f3f</div>
              </div>
            </div>
          </div>

          {/* Action Colors */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Action Colors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="h-24 bg-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white">Primary Action</span>
                </div>
                <div className="text-sm">
                  <div className="text-white">Primary Button</div>
                  <div className="text-gray-500 font-mono">#f97316 (orange-500)</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-24 bg-orange-600 rounded-lg flex items-center justify-center">
                  <span className="text-white">Primary Hover</span>
                </div>
                <div className="text-sm">
                  <div className="text-white">Button Hover</div>
                  <div className="text-gray-500 font-mono">#ea580c (orange-600)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Status Colors */}
          <div>
            <h3 className="text-xl mb-4 text-gray-300">Status Colors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Success */}
              <div className="space-y-3">
                <div className="bg-green-500/20 border border-green-500/30 p-4 rounded-lg">
                  <div className="text-green-400 mb-2">Success</div>
                  <div className="text-xs space-y-1">
                    <div className="text-green-400">Text: #4ade80</div>
                    <div className="text-green-400">BG: #22c55e/20</div>
                    <div className="text-green-400">Border: #22c55e/30</div>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-3">
                <div className="bg-blue-500/20 border border-blue-500/30 p-4 rounded-lg">
                  <div className="text-blue-400 mb-2">Info</div>
                  <div className="text-xs space-y-1">
                    <div className="text-blue-400">Text: #60a5fa</div>
                    <div className="text-blue-400">BG: #3b82f6/20</div>
                    <div className="text-blue-400">Border: #3b82f6/30</div>
                  </div>
                </div>
              </div>

              {/* Warning */}
              <div className="space-y-3">
                <div className="bg-yellow-500/20 border border-yellow-500/30 p-4 rounded-lg">
                  <div className="text-yellow-400 mb-2">Warning</div>
                  <div className="text-xs space-y-1">
                    <div className="text-yellow-400">Text: #facc15</div>
                    <div className="text-yellow-400">BG: #eab308/20</div>
                    <div className="text-yellow-400">Border: #eab308/30</div>
                  </div>
                </div>
              </div>

              {/* Error */}
              <div className="space-y-3">
                <div className="bg-red-500/20 border border-red-500/30 p-4 rounded-lg">
                  <div className="text-red-400 mb-2">Error</div>
                  <div className="text-xs space-y-1">
                    <div className="text-red-400">Text: #f87171</div>
                    <div className="text-red-400">BG: #ef4444/20</div>
                    <div className="text-red-400">Border: #ef4444/30</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Typography Section */}
        <section className="mb-16">
          <h2 className="text-3xl mb-8">Typography</h2>
          
          <div className="space-y-6 bg-[#1a1a1a] p-8 rounded-xl border border-[#2a2a2a]">
            {/* Heading 1 */}
            <div className="border-b border-[#2a2a2a] pb-6">
              <h1 className="mb-3">Heading 1 - Connect Platform</h1>
              <div className="text-sm text-gray-400 space-y-1">
                <div>Size: 36px (2.25rem) • Weight: 500 • Line Height: 1.5</div>
                <div className="font-mono">className: text-4xl</div>
              </div>
            </div>

            {/* Heading 2 */}
            <div className="border-b border-[#2a2a2a] pb-6">
              <h2 className="mb-3">Heading 2 - Section Title</h2>
              <div className="text-sm text-gray-400 space-y-1">
                <div>Size: 30px (1.875rem) • Weight: 500 • Line Height: 1.5</div>
                <div className="font-mono">className: text-3xl</div>
              </div>
            </div>

            {/* Heading 3 */}
            <div className="border-b border-[#2a2a2a] pb-6">
              <h3 className="mb-3">Heading 3 - Card Title</h3>
              <div className="text-sm text-gray-400 space-y-1">
                <div>Size: 20px (1.25rem) • Weight: 500 • Line Height: 1.5</div>
                <div className="font-mono">className: text-xl</div>
              </div>
            </div>

            {/* Body Text */}
            <div className="border-b border-[#2a2a2a] pb-6">
              <p className="mb-3">Body Text - This is the standard body text used throughout the application for paragraphs and general content.</p>
              <div className="text-sm text-gray-400 space-y-1">
                <div>Size: 16px (1rem) • Weight: 400 • Line Height: 1.5</div>
                <div className="font-mono">className: text-base</div>
              </div>
            </div>

            {/* Small/Caption */}
            <div>
              <p className="text-sm mb-3">Small/Caption - Used for metadata, captions, and supporting information.</p>
              <div className="text-sm text-gray-400 space-y-1">
                <div>Size: 14px (0.875rem) • Weight: 400 • Line Height: 1.5</div>
                <div className="font-mono">className: text-sm</div>
              </div>
            </div>
          </div>
        </section>

        {/* Spacing & Radius Section */}
        <section className="mb-16">
          <h2 className="text-3xl mb-8">Spacing & Radius</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Border Radius */}
            <div>
              <h3 className="text-xl mb-4 text-gray-300">Border Radius</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-orange-500 rounded-lg"></div>
                  <div>
                    <div className="text-white">Cards</div>
                    <div className="text-gray-400 text-sm">12px (0.75rem)</div>
                    <div className="text-gray-500 text-xs font-mono">rounded-lg</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-orange-500 rounded-md"></div>
                  <div>
                    <div className="text-white">Buttons</div>
                    <div className="text-gray-400 text-sm">8px (0.5rem)</div>
                    <div className="text-gray-500 text-xs font-mono">rounded-md</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-orange-500 rounded-full"></div>
                  <div>
                    <div className="text-white">Pills/Avatars</div>
                    <div className="text-gray-400 text-sm">9999px (full)</div>
                    <div className="text-gray-500 text-xs font-mono">rounded-full</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Gap Values */}
            <div>
              <h3 className="text-xl mb-4 text-gray-300">Gap Values</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-12 bg-orange-500 rounded"></div>
                  <div>
                    <div className="text-white">Small Gap</div>
                    <div className="text-gray-400 text-sm">12px (0.75rem)</div>
                    <div className="text-gray-500 text-xs font-mono">gap-3</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-4 h-12 bg-orange-500 rounded"></div>
                  <div>
                    <div className="text-white">Medium Gap</div>
                    <div className="text-gray-400 text-sm">16px (1rem)</div>
                    <div className="text-gray-500 text-xs font-mono">gap-4</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-12 bg-orange-500 rounded"></div>
                  <div>
                    <div className="text-white">Large Gap</div>
                    <div className="text-gray-400 text-sm">24px (1.5rem)</div>
                    <div className="text-gray-500 text-xs font-mono">gap-6</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-12 bg-orange-500 rounded"></div>
                  <div>
                    <div className="text-white">Section Gap</div>
                    <div className="text-gray-400 text-sm">32px (2rem)</div>
                    <div className="text-gray-500 text-xs font-mono">gap-8</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Icons Section */}
        <section className="mb-16">
          <h2 className="text-3xl mb-8">Icons</h2>
          
          <div className="bg-[#1a1a1a] p-8 rounded-xl border border-[#2a2a2a]">
            <div className="mb-6">
              <h3 className="text-xl mb-2 text-gray-300">Library</h3>
              <p className="text-gray-400">Lucide React</p>
              <code className="text-orange-500 text-sm">npm install lucide-react</code>
            </div>

            <div>
              <h3 className="text-xl mb-4 text-gray-300">Size Scale</h3>
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <Star size={16} className="text-orange-500 mx-auto mb-2" />
                  <div className="text-sm text-gray-400">Small</div>
                  <div className="text-xs text-gray-500">16px</div>
                </div>
                <div className="text-center">
                  <Star size={20} className="text-orange-500 mx-auto mb-2" />
                  <div className="text-sm text-gray-400">Default</div>
                  <div className="text-xs text-gray-500">20px</div>
                </div>
                <div className="text-center">
                  <Star size={24} className="text-orange-500 mx-auto mb-2" />
                  <div className="text-sm text-gray-400">Large</div>
                  <div className="text-xs text-gray-500">24px</div>
                </div>
                <div className="text-center">
                  <Star size={32} className="text-orange-500 mx-auto mb-2" />
                  <div className="text-sm text-gray-400">XL</div>
                  <div className="text-xs text-gray-500">32px</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Components Section */}
        <section className="mb-16">
          <h2 className="text-3xl mb-8">Components</h2>

          {/* Buttons */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Buttons</h3>
            <div className="bg-[#1a1a1a] p-8 rounded-xl border border-[#2a2a2a]">
              <div className="flex flex-wrap gap-4 items-center mb-6">
                <button className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors">
                  Primary Button
                </button>
                <button className="px-6 py-2.5 bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white rounded-lg transition-colors">
                  Secondary Button
                </button>
                <button className="px-6 py-2.5 bg-white/5 text-gray-400 rounded-lg hover:bg-white/10 transition-colors">
                  Ghost Button
                </button>
              </div>
              <div className="text-sm text-gray-400 font-mono space-y-1">
                <div>Primary: bg-orange-500 hover:bg-orange-600</div>
                <div>Secondary: border border-orange-500 text-orange-500</div>
                <div>Ghost: bg-white/5 hover:bg-white/10</div>
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Input</h3>
            <div className="bg-[#1a1a1a] p-8 rounded-xl border border-[#2a2a2a]">
              <input
                type="text"
                placeholder="Enter text..."
                className="w-full max-w-md bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg px-4 py-3 text-gray-300 placeholder:text-gray-600 focus:outline-none focus:border-orange-500/50 mb-4"
              />
              <div className="text-sm text-gray-400 font-mono">
                bg-[#0f0f0f] border-[#2a2a2a] focus:border-orange-500/50
              </div>
            </div>
          </div>

          {/* Card */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Card</h3>
            <div className="bg-[#1a1a1a] p-8 rounded-xl border border-[#2a2a2a]">
              <div className="bg-[#1a1a1a] rounded-xl border border-[#2a2a2a] p-6 max-w-md hover:border-orange-500/30 transition-all">
                <h4 className="mb-2">Card Title</h4>
                <p className="text-gray-400 text-sm mb-4">
                  This is a basic card structure with hover effects and proper spacing.
                </p>
                <button className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors">
                  Action Button
                </button>
              </div>
              <div className="text-sm text-gray-400 font-mono mt-4">
                bg-[#1a1a1a] border-[#2a2a2a] hover:border-orange-500/30
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Badges/Tags</h3>
            <div className="bg-[#1a1a1a] p-8 rounded-xl border border-[#2a2a2a]">
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-3 py-1.5 bg-green-500/20 text-green-400 text-sm rounded-full border border-green-500/30 flex items-center gap-1.5">
                  <Check size={14} />
                  Success
                </span>
                <span className="px-3 py-1.5 bg-blue-500/20 text-blue-400 text-sm rounded-full border border-blue-500/30 flex items-center gap-1.5">
                  <Info size={14} />
                  Info
                </span>
                <span className="px-3 py-1.5 bg-yellow-500/20 text-yellow-400 text-sm rounded-full border border-yellow-500/30 flex items-center gap-1.5">
                  <AlertCircle size={14} />
                  Warning
                </span>
                <span className="px-3 py-1.5 bg-red-500/20 text-red-400 text-sm rounded-full border border-red-500/30 flex items-center gap-1.5">
                  <X size={14} />
                  Error
                </span>
              </div>
              <div className="text-sm text-gray-400 font-mono space-y-1">
                <div>Success: bg-green-500/20 text-green-400 border-green-500/30</div>
                <div>Info: bg-blue-500/20 text-blue-400 border-blue-500/30</div>
                <div>Warning: bg-yellow-500/20 text-yellow-400 border-yellow-500/30</div>
                <div>Error: bg-red-500/20 text-red-400 border-red-500/30</div>
              </div>
            </div>
          </div>

          {/* Avatar */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Avatar</h3>
            <div className="bg-[#1a1a1a] p-8 rounded-xl border border-[#2a2a2a]">
              <div className="flex gap-4 items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center">
                  <User size={20} className="text-white" />
                </div>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <User size={24} className="text-white" />
                </div>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-cyan-500 flex items-center justify-center">
                  <User size={32} className="text-white" />
                </div>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-400 to-orange-500 flex items-center justify-center">
                  <User size={40} className="text-white" />
                </div>
              </div>
              <div className="text-sm text-gray-400 space-y-1">
                <div className="font-mono">rounded-full + gradient backgrounds</div>
                <div>Sizes: 40px, 48px, 64px, 80px</div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="mb-8">
            <h3 className="text-xl mb-4 text-gray-300">Table</h3>
            <div className="bg-[#1a1a1a] p-8 rounded-xl border border-[#2a2a2a]">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#2a2a2a]">
                      <th className="text-left py-3 px-4 text-sm text-gray-400">Name</th>
                      <th className="text-left py-3 px-4 text-sm text-gray-400">Role</th>
                      <th className="text-left py-3 px-4 text-sm text-gray-400">Status</th>
                      <th className="text-left py-3 px-4 text-sm text-gray-400">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#2a2a2a] hover:bg-white/5">
                      <td className="py-3 px-4 text-white">John Doe</td>
                      <td className="py-3 px-4 text-gray-400">UX Designer</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
                          Active
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-orange-500 hover:text-orange-400 text-sm">
                          View Profile
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="text-sm text-gray-400 font-mono mt-4">
                border-b border-[#2a2a2a] hover:bg-white/5
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm py-8 border-t border-[#2a2a2a]">
          <p>Connect Platform Design System v1.0</p>
        </footer>
      </div>
    </div>
  );
}
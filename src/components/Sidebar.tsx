import { motion, AnimatePresence } from 'motion/react';
import { Search, X, LayoutGrid, Newspaper, Code2, Bot, HelpCircle, Headset, Info } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const MENU_ITEMS = [
  { id: 'pets', label: 'Усі пети', icon: LayoutGrid },
  { id: 'news', label: 'Новини', icon: Newspaper },
  { id: 'devs', label: 'Розробники', icon: Code2 },
  { id: 'ai', label: '🤖 ШІ Помічник', icon: Bot },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
  { id: 'support', label: 'Підтримка', icon: Headset },
  { id: 'about', label: 'Про сайт', icon: Info },
];

export default function Sidebar({
  isOpen,
  onClose,
  activeSection,
  onSectionChange,
  searchQuery,
  onSearchChange,
}: SidebarProps) {
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.nav
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={cn(
          "fixed top-0 left-0 h-full w-[280px] bg-[#0d1117] border-right border-[#30363d] z-50 p-6 flex flex-col",
          !isOpen && "pointer-events-none lg:pointer-events-auto lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold tracking-tighter text-[#7b6ef6]">ELITE STORE</h2>
          <button onClick={onClose} className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Пошук пета..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-[#161b22] border border-[#30363d] rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#7b6ef6] transition-all"
          />
        </div>

        <ul className="flex-1 space-y-1">
          {MENU_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => {
                  onSectionChange(item.id);
                  if (window.innerWidth < 1024) onClose();
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                  activeSection === item.id
                    ? "bg-[#7b6ef6] text-white shadow-lg shadow-[#7b6ef6]/20"
                    : "text-gray-400 hover:text-white hover:bg-[#161b22]"
                )}
              >
                <item.icon size={20} className={cn(activeSection === item.id ? "text-white" : "text-gray-400 group-hover:text-white")} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6 border-t border-[#30363d]">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center">EliteStore Professional © 2026</p>
        </div>
      </motion.nav>
    </>
  );
}

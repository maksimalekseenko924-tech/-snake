/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Menu, LayoutGrid, Newspaper, Code2, Bot, HelpCircle, Headset, Info, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import PetCard from './components/PetCard';
import AIAssistant from './components/AIAssistant';
import PetModal from './components/PetModal';
import { PETS, type Pet } from './constants';
import { cn } from './lib/utils';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('pets');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  const filteredPets = useMemo(() => {
    return PETS.filter(pet => 
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const renderContent = () => {
    switch (activeSection) {
      case 'pets':
        return (
          <div className="space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-white tracking-tight sm:text-4xl">🐾 Усі пети</h1>
                <p className="text-gray-500 mt-1">Знайдіть найкращих улюбленців для свого акаунта</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-[#161b22] border border-[#30363d] rounded-2xl">
                <LayoutGrid size={18} className="text-[#7b6ef6]" />
                <span className="text-sm font-medium text-gray-300">{filteredPets.length} результатів</span>
              </div>
            </header>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 sm:gap-4">
              <AnimatePresence mode="popLayout">
                {filteredPets.map((pet, index) => (
                  <div key={pet.id} onClick={() => setSelectedPet(pet)} className="cursor-pointer">
                    <PetCard pet={pet} index={index} />
                  </div>
                ))}
              </AnimatePresence>
            </div>

            {filteredPets.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 bg-[#161b22] rounded-full flex items-center justify-center mb-4 border border-[#30363d]">
                  <LayoutGrid size={32} className="text-gray-600" />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">Нічого не знайдено</h3>
                <p className="text-gray-500 mt-2">Спробуйте змінити запит пошуку</p>
              </motion.div>
            )}
          </div>
        );
      
      case 'ai':
        return <AIAssistant />;

      case 'devs':
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <button 
              onClick={() => setActiveSection('pets')}
              className="flex items-center gap-2 text-gray-400 hover:text-[#7b6ef6] transition-colors group"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Назад до каталогу</span>
            </button>
            <header className="text-center space-y-2">
              <h1 className="text-3xl font-black text-white tracking-tight">Розробники</h1>
              <p className="text-gray-500">Команда, що стоїть за EliteStore Professional</p>
            </header>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-[#161b22] to-[#0d1117] border border-[#30363d] rounded-[2.5rem] p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Code2 size={120} />
              </div>
              
              <div className="w-24 h-24 rounded-3xl bg-[#7b6ef6] flex items-center justify-center mb-6 shadow-xl shadow-[#7b6ef6]/30">
                <span className="text-4xl font-black text-white">S</span>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-1">Snake Kol</h2>
              <p className="text-[#7b6ef6] font-medium mb-4">Головний розробник & Власник</p>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
                Створюю найкращі рішення для торгівлі віртуальними предметами. Моя мета — зробити EliteStore найзручнішим місцем для вашого хобі.
              </p>
              
              <div className="flex gap-4">
                <a 
                  href="https://t.me/snake_kol" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 bg-[#0088cc] text-white rounded-xl font-bold text-sm hover:scale-105 transition-transform"
                >
                  Зв'язатися
                </a>
              </div>
            </motion.div>
          </div>
        );

      case 'support':
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <button 
              onClick={() => setActiveSection('pets')}
              className="flex items-center gap-2 text-gray-400 hover:text-[#7b6ef6] transition-colors group"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Назад до каталогу</span>
            </button>
            <header className="text-center space-y-2">
              <h1 className="text-3xl font-black text-white tracking-tight">Підтримка</h1>
              <p className="text-gray-500">Ми завжди радi допомогти вам</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.a 
                whileHover={{ y: -4 }}
                href="https://t.me/snake_kol"
                target="_blank"
                className="p-6 bg-[#161b22] border border-[#30363d] rounded-3xl space-y-4 hover:border-[#7b6ef6]/50 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                  <Headset className="text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-white">Технічна допомога</h3>
                  <p className="text-xs text-gray-500 mt-1">Звертайтеся щодо помилок на сайті</p>
                </div>
              </motion.a>

              <motion.button 
                whileHover={{ y: -4 }}
                onClick={() => setActiveSection('ai')}
                className="p-6 bg-[#161b22] border border-[#30363d] rounded-3xl space-y-4 text-left hover:border-[#7b6ef6]/50 transition-all group"
              >
                <div className="w-12 h-12 bg-[#7b6ef6]/20 rounded-2xl flex items-center justify-center group-hover:bg-[#7b6ef6]/30 transition-colors">
                  <Bot className="text-[#7b6ef6]" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-white">ШІ Допомога</h3>
                  <p className="text-xs text-gray-500 mt-1">Миттєві відповіді на ваші питання</p>
                </div>
              </motion.button>
            </div>

            <div className="bg-[#0d1117] border border-[#30363d] rounded-3xl p-8 text-center bg-dots-pattern">
              <h3 className="text-lg font-bold text-white mb-2">Об'ява</h3>
              <p className="text-sm text-gray-400 italic">"Ваша безпека та комфорт — наш пріоритет. Завжди перевіряйте продавців перед оплатою."</p>
            </div>
          </div>
        );

      case 'news':
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <button onClick={() => setActiveSection('pets')} className="flex items-center gap-2 text-gray-400 hover:text-[#7b6ef6] transition-colors group">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Назад до каталогу</span>
            </button>
            <h1 className="text-3xl font-black text-white">Новини</h1>
            <div className="space-y-4">
              <div className="p-8 bg-gradient-to-br from-[#7b6ef6]/20 to-[#161b22] border border-[#7b6ef6]/30 rounded-[2rem] space-y-4 text-center">
                <div className="inline-block p-3 bg-[#7b6ef6] rounded-2xl text-white mb-2">
                  <Newspaper size={32} />
                </div>
                <h2 className="text-2xl font-black text-white px-4">Вітаю! Мій сайт тепер в мережі 🚀</h2>
                <p className="text-gray-300">Це повідомлення бачать усі користувачі інтернету.</p>
                <div className="text-[10px] text-[#7b6ef6] font-bold uppercase tracking-widest mt-4">Щойно опубліковано</div>
              </div>
              <div className="p-6 bg-[#161b22] border border-[#30363d] rounded-3xl space-y-2">
                  <span className="text-[10px] text-[#7b6ef6] font-bold uppercase tracking-widest">10 Травня, 2026</span>
                  <h3 className="text-lg font-bold text-white">Глобальне оновлення каталогу EliteStore</h3>
                  <p className="text-sm text-gray-400">Ми додали понад 130 нових петів та впровадили систему 3D-перегляду для кожного товару!</p>
                </div>
            </div>
          </div>
        );

      case 'faq':
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <button onClick={() => setActiveSection('pets')} className="flex items-center gap-2 text-gray-400 hover:text-[#7b6ef6] transition-colors group">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Назад до каталогу</span>
            </button>
            <h1 className="text-3xl font-black text-white">FAQ</h1>
            <div className="space-y-4">
              {[
                { q: "Як купити пета?", a: "Натисніть на кнопку 'ПРОДАТЬ' або зв'яжіться з автором через Telegram." },
                { q: "Чи безпечно це?", a: "Ми лише агрегатор. Завжди будьте обережні при проведенні особистих угод." },
                { q: "Як додати свого пета?", a: "Зверніться до підтримки або напишіть адміністратору магазину." }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-[#161b22] border border-[#30363d] rounded-3xl space-y-2">
                  <h3 className="text-sm font-bold text-[#7b6ef6]">Q: {item.q}</h3>
                  <p className="text-sm text-gray-300">A: {item.a}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'about':
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <button onClick={() => setActiveSection('pets')} className="flex items-center gap-2 text-gray-400 hover:text-[#7b6ef6] transition-colors group">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Назад до каталогу</span>
            </button>
            <h1 className="text-3xl font-black text-white">Про сайт</h1>
            <div className="p-8 bg-[#161b22] border border-[#30363d] rounded-[2.5rem] space-y-6">
              <p className="text-gray-300 leading-relaxed text-lg font-medium">
                EliteStore Professional — це преміальний майданчик для торгівлі та перегляду віртуальних улюбленців. Ми створили цей простір, щоб кожен міг знайти свого ідеального супутника.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#0d1117] rounded-2xl border border-[#30363d] text-center">
                  <p className="text-2xl font-black text-[#7b6ef6]">130+</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Петів</p>
                </div>
                <div className="p-4 bg-[#0d1117] rounded-2xl border border-[#30363d] text-center">
                  <p className="text-2xl font-black text-[#7b6ef6]">24/7</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">Підтримка</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  if (!hasEntered) {
    return (
      <div className="min-h-screen bg-[#0b0e11] flex items-center justify-center p-6 bg-dots-pattern overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-8 z-10"
        >
          <div className="space-y-4">
            <motion.div
              animate={{ 
                rotateY: [0, 360],
                y: [-10, 10, -10]
              }}
              transition={{ 
                rotateY: { duration: 10, repeat: Infinity, ease: "linear" },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              className="w-32 h-32 bg-gradient-to-br from-[#7b6ef6] to-[#6c5ee0] rounded-[2.5rem] mx-auto flex items-center justify-center shadow-2xl shadow-[#7b6ef6]/30"
            >
               <LayoutGrid size={48} className="text-white" />
            </motion.div>
            <h1 className="text-4xl font-black text-white tracking-tighter">ELITE STORE</h1>
            <p className="text-gray-400">Найбільший маркетплейс віртуальних петів. Відкрито для всіх.</p>
          </div>
          
          <button
            onClick={() => setHasEntered(true)}
            className="w-full bg-[#7b6ef6] hover:bg-[#6c5ee0] text-white py-4 rounded-2xl font-bold transition-all active:scale-95 shadow-xl shadow-[#7b6ef6]/20 group flex items-center justify-center gap-2"
          >
            УВІЙТИ В МАГАЗИН
            <ArrowLeft className="rotate-180 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="text-[10px] text-gray-600 uppercase tracking-widest">© 2026 EliteStore Professional</p>
        </motion.div>
        
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7b6ef6] blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0088cc] blur-[120px] rounded-full animate-pulse delay-700" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0e11] text-gray-100 flex font-sans">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1 lg:ml-[280px] p-6 lg:p-10 min-w-0">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden mb-8 p-3 bg-[#7b6ef6] text-white rounded-2xl shadow-lg shadow-[#7b6ef6]/20 hover:scale-105 transition-all active:scale-95"
        >
          <Menu size={24} />
        </button>

        <motion.div
          key={activeSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>

      <PetModal pet={selectedPet} onClose={() => setSelectedPet(null)} />

      {/* Floating Gradient */}
      <div className="fixed top-0 right-0 w-[50vw] h-[50vh] bg-[#7b6ef6]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[30vw] h-[30vh] bg-[#0088cc]/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />
    </div>
  );
}

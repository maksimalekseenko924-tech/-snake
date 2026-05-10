import { motion, AnimatePresence } from 'motion/react';
import { X, Rotate3d, ExternalLink, User, ArrowLeft } from 'lucide-react';
import { type Pet, RARITY_COLORS } from '../constants';

interface PetModalProps {
  pet: Pet | null;
  onClose: () => void;
}

export default function PetModal({ pet, onClose }: PetModalProps) {
  if (!pet) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0d1117] border border-[#30363d] rounded-[2.5rem] overflow-hidden shadow-2xl"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 left-6 p-2 text-gray-500 hover:text-white bg-[#161b22] rounded-full z-10 flex items-center gap-2 px-4 group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Вийти</span>
          </button>

          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white bg-[#161b22] rounded-full z-10 md:hidden"
          >
            <X size={20} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* 3D Showcase Area */}
            <div className="bg-[#161b22] p-8 flex flex-col items-center justify-center border-r border-[#30363d]">
              <div className="flex items-center gap-2 mb-8 text-[#7b6ef6] bg-[#7b6ef6]/10 px-4 py-1.5 rounded-full border border-[#7b6ef6]/20">
                <Rotate3d size={16} className="animate-spin-slow" />
                <span className="text-[10px] font-bold tracking-widest uppercase">3D Preview Mode</span>
              </div>

              <motion.div
                animate={{ 
                  rotateY: [0, 360],
                  y: [-10, 10, -10]
                }}
                transition={{ 
                  rotateY: { duration: 10, repeat: Infinity, ease: "linear" },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                className="relative cursor-pointer"
              >
                <img
                  src={pet.imageUrl}
                  alt={pet.name}
                  className="w-64 h-64 object-contain drop-shadow-[0_20px_50px_rgba(123,110,246,0.3)]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 bg-[#7b6ef6]/10 blur-xl rounded-full" />
              </motion.div>
            </div>

            {/* Info Area */}
            <div className="p-8 space-y-6">
              <div>
                <span className={`text-xs font-bold tracking-[0.2em] uppercase ${RARITY_COLORS[pet.rarity]}`}>
                  {pet.rarity}
                </span>
                <h2 className="text-3xl font-black text-white mt-1">{pet.name}</h2>
                <p className="text-gray-500 font-medium">Колекція {pet.year}</p>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-[#161b22] rounded-2xl border border-[#30363d]">
                  <p className="text-xs text-gray-500 mb-1">Поточна ціна</p>
                  <p className="text-2xl font-black text-[#7b6ef6]">{pet.price.toFixed(2)} USD</p>
                </div>

                <div className="flex items-center gap-3 p-4 bg-[#161b22] rounded-2xl border border-[#30363d]">
                  <div className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center">
                    <User size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Продавець</p>
                    <p className="text-sm font-bold text-white">{pet.author}</p>
                  </div>
                </div>
              </div>

              <a
                href={pet.authorTelegram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#0088cc] hover:bg-[#0077b5] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-[#0088cc]/20"
              >
                <ExternalLink size={20} />
                ЗВ'ЯЗАТИСЯ З ПРОДАВЦЕМ
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

import { motion } from 'motion/react';
import { ExternalLink, User as UserIcon } from 'lucide-react';
import { type Pet, RARITY_COLORS } from '../constants';

interface PetCardProps {
  pet: Pet;
  index: number;
}

export default function PetCard({ pet, index }: PetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02 }}
      whileHover={{ y: -3 }}
      className="group relative bg-[#161b22] rounded-[1.5rem] p-3 sm:p-4 border border-[#30363d] hover:border-[#7b6ef6]/50 transition-all shadow-lg overflow-hidden flex flex-col h-full"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#7b6ef6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative flex flex-col items-center text-center h-full">
        <div className="flex items-center justify-between w-full mb-2">
          <span className={`text-[8px] font-bold tracking-widest uppercase ${RARITY_COLORS[pet.rarity]}`}>
            {pet.rarity}
          </span>
          <span className="text-[8px] text-gray-500">{pet.year}</span>
        </div>

        <div className="w-full aspect-square mb-2 rounded-xl overflow-hidden bg-black/10 transition-colors group-hover:bg-black/20 flex items-center justify-center p-1">
          <img
            src={pet.imageUrl}
            alt={pet.name}
            className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </div>

        <h3 className="text-xs font-bold text-white mb-1 line-clamp-1">{pet.name}</h3>
        
        <p className="text-sm font-black text-[#7b6ef6] mb-3">
          {pet.price.toFixed(2)} <span className="text-[10px]">USD</span>
        </p>

        <a
          href={pet.authorTelegram}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full mt-auto bg-[#0088cc] hover:bg-[#0077b5] text-white py-2 px-2 rounded-lg font-bold text-[10px] flex items-center justify-center gap-1 transition-all active:scale-95 shadow-md shadow-[#0088cc]/10 mb-2"
        >
          <span>🔹 ПРОДАТЬ</span>
        </a>

        <div className="flex items-center gap-1 text-gray-500 text-[8px] truncate max-w-full">
          <UserIcon size={10} className="shrink-0" />
          <span className="truncate">{pet.author}</span>
        </div>
      </div>
    </motion.div>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';
import { Festival } from '@/types/festival';
import { formatTitle } from '@/lib/utils';

interface FestivalCardProps {
  festival: Festival;
  featured?: boolean;
}

export default function FestivalCard({ festival, featured = false }: FestivalCardProps) {
  return (
    <Link href={`/festival/${festival.UC_SEQ}`} className={`group block w-full h-full ${featured ? 'md:col-span-2' : ''}`}>
      <div className="relative flex flex-col h-full min-h-[400px] overflow-hidden rounded-[2rem] bg-zinc-900 shadow-xl ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 hover:ring-white/20">
        {/* Background Image */}
        {festival.MAIN_IMG_NORMAL ? (
          <Image
            src={festival.MAIN_IMG_NORMAL}
            alt={festival.TITLE || festival.MAIN_TITLE}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes={featured ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950" />
        )}
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-[#050914] opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/80 to-transparent" />

        {/* Top Badge */}
        <div className="absolute left-6 top-6 z-10">
          <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest text-white backdrop-blur-md ring-1 ring-white/20">
            {festival.GUGUN_NM}
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 mt-auto flex flex-col p-6 sm:p-8">
          <h3 className={`line-clamp-2 font-extrabold leading-tight text-white drop-shadow-lg transition-transform duration-500 group-hover:-translate-y-2 ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>
            {formatTitle(festival.MAIN_TITLE || festival.TITLE)}
          </h3>
          <p className="mt-3 line-clamp-2 text-sm font-medium leading-relaxed text-gray-300 drop-shadow-md transition-all duration-500 group-hover:-translate-y-2 group-hover:text-gray-200">
            {festival.SUBTITLE || festival.ITEMCNTNTS.replace(/<[^>]*>?/gm, '')}
          </p>
          
          {/* Hidden Info revealed on hover */}
          <div className="mt-4 flex flex-col gap-3 overflow-hidden opacity-0 max-h-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4">
            <div className="flex items-center text-sm font-semibold text-blue-300">
              <Calendar className="mr-2 h-4 w-4" />
              <span className="line-clamp-1">{festival.USAGE_DAY_WEEK_AND_TIME}</span>
            </div>
            <div className="flex items-center text-sm font-semibold text-rose-300">
              <MapPin className="mr-2 h-4 w-4" />
              <span className="line-clamp-1">{festival.MAIN_PLACE || festival.PLACE}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

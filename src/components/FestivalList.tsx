'use client';

import useSWR from 'swr';
import FestivalCard from '@/components/ui/FestivalCard';
import SkeletonCard from '@/components/ui/SkeletonCard';
import { FestivalResponse } from '@/types/festival';
import { Search } from 'lucide-react';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatTitle } from '@/lib/utils';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function FestivalList() {
  const { data, error, isLoading } = useSWR<FestivalResponse>('/api/festivals?numOfRows=100', fetcher);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGugun, setSelectedGugun] = useState<string>('전체');

  const festivals = useMemo(() => data?.getFestivalKr?.item || [], [data]);
  const guguns = useMemo(() => ['전체', ...Array.from(new Set(festivals.map(f => f.GUGUN_NM))).filter(Boolean).sort()], [festivals]);

  const filteredFestivals = useMemo(() => {
    return festivals.filter((festival) => {
      const rawTitle = festival.MAIN_TITLE || festival.TITLE || '';
      const cleanTitle = formatTitle(String(rawTitle));
      const searchTarget = cleanTitle.replace(/\s+/g, '').toLowerCase();
      const searchInput = searchTerm.replace(/\s+/g, '').toLowerCase();
      
      const matchesSearch = searchTarget.includes(searchInput);
      const matchesGugun = selectedGugun === '전체' || festival.GUGUN_NM === selectedGugun;
      return matchesSearch && matchesGugun;
    });
  }, [festivals, searchTerm, selectedGugun]);

  if (error) return (
    <div className="flex h-64 items-center justify-center text-red-400 bg-red-500/10 rounded-3xl border border-red-500/20">
      데이터를 불러오는 데 실패했습니다.
    </div>
  );

  return (
    <div className="w-full">
      {/* Floating Controls */}
      <div className="sticky top-24 z-40 mb-12 flex flex-col gap-4 lg:flex-row lg:items-center bg-white/70 p-4 sm:p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] ring-1 ring-black/5 backdrop-blur-xl">
        <div className="relative w-full lg:w-80 shrink-0">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <Search className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type="text"
            className="block w-full rounded-2xl border-0 bg-white/60 py-3 pl-12 pr-4 text-gray-900 ring-1 ring-inset ring-gray-200 placeholder:text-gray-500 focus:bg-white focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6 transition-all shadow-sm"
            placeholder="축제 이름 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 [&::-webkit-scrollbar]:hidden w-full flex-1 min-w-0">
          {guguns.map(gugun => (
            <button
              key={gugun}
              onClick={() => setSelectedGugun(gugun)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold tracking-wide transition-all ${
                selectedGugun === gugun
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white/50 text-gray-600 hover:bg-white hover:text-gray-900 ring-1 ring-gray-200 shadow-sm'
              }`}
            >
              {gugun}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 auto-rows-[minmax(400px,_auto)]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <AnimatePresence mode="popLayout">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <motion.div key={`skel-${i}`} layout className={i === 0 ? 'md:col-span-2' : ''}>
                <SkeletonCard featured={i === 0} />
              </motion.div>
            ))
          ) : filteredFestivals.length > 0 ? (
            filteredFestivals.map((festival, index) => (
              <motion.div
                key={festival.UC_SEQ}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={index === 0 ? 'md:col-span-2' : ''}
              >
                <FestivalCard festival={festival} featured={index === 0} />
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="col-span-full flex h-[400px] items-center justify-center text-gray-500 bg-white rounded-[2rem] ring-1 ring-black/5 shadow-sm"
            >
              <div className="text-center">
                <Search className="mx-auto h-12 w-12 text-gray-500 mb-4 opacity-50" />
                <p className="text-lg font-medium">검색 결과가 없습니다.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

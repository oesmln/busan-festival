import { getFestivalById } from '@/lib/api';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Calendar, MapPin, Phone, Globe, Info, Ticket, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { formatTitle } from '@/lib/utils';

export default async function FestivalDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);
  const festival = await getFestivalById(id);

  if (!festival) {
    notFound();
  }

  const createMarkup = (html: string) => {
    return { __html: html };
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-gray-900 overflow-hidden">
      {/* Parallax Hero Image (Fixed background) */}
      <div className="fixed inset-0 h-[75vh] w-full z-0">
        {festival.MAIN_IMG_NORMAL ? (
          <Image
            src={festival.MAIN_IMG_NORMAL}
            alt={festival.TITLE || festival.MAIN_TITLE}
            fill
            className="object-cover opacity-80"
            sizes="100vw"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-50" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/80 to-slate-50" />
      </div>

      {/* Floating Content */}
      <div className="relative z-10 container mx-auto px-6 pt-[45vh] pb-24 max-w-6xl">
        <Link href="/" className="inline-flex items-center text-sm font-bold tracking-widest text-gray-600 hover:text-gray-900 mb-8 transition-colors hover:-translate-x-1 duration-300 drop-shadow-sm bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm ring-1 ring-black/5">
          <ArrowLeft className="mr-2 h-4 w-4" />
          BACK TO LIST
        </Link>

        <div className="mb-12 max-w-4xl">
          <div className="inline-flex items-center rounded-full bg-blue-600 px-5 py-2 text-sm font-bold tracking-widest text-white mb-6 shadow-md">
            {festival.GUGUN_NM}
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-gray-900 tracking-tighter drop-shadow-sm leading-[1.1]">
            {formatTitle(festival.MAIN_TITLE || festival.TITLE)}
          </h1>
          {festival.SUBTITLE && (
            <p className="mt-6 text-xl sm:text-2xl font-medium text-gray-700 max-w-3xl leading-relaxed">
              {festival.SUBTITLE}
            </p>
          )}
        </div>

        {/* Content Box */}
        <div className="rounded-[3rem] bg-white/90 backdrop-blur-3xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/5 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            {/* Left Content */}
            <div className="lg:col-span-2 p-8 sm:p-14 border-b lg:border-b-0 lg:border-r border-black/5">
              <section>
                <h2 className="text-2xl font-bold mb-8 flex items-center text-gray-900 border-b border-black/5 pb-6">
                  <Info className="mr-4 h-7 w-7 text-blue-500" />
                  ABOUT FESTIVAL
                </h2>
                <div 
                  className="prose prose-lg max-w-none text-gray-700 whitespace-pre-wrap leading-[1.8] marker:text-blue-500 prose-a:text-blue-600"
                  dangerouslySetInnerHTML={createMarkup(festival.ITEMCNTNTS)}
                />
              </section>
            </div>

            {/* Right Sidebar */}
            <div className="p-8 sm:p-14 space-y-12 bg-gray-50/50">
              <div>
                <h3 className="font-bold text-xl mb-8 text-gray-900 tracking-wide">
                  기본 정보
                </h3>
                <ul className="space-y-8">
                  <li className="flex items-start">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 mr-5 ring-1 ring-blue-100 shadow-sm">
                      <Calendar className="h-6 w-6" />
                    </div>
                    <div className="pt-2">
                      <span className="block text-xs font-bold uppercase tracking-widest text-gray-500">기간</span>
                      <span className="mt-1.5 block text-sm font-semibold text-gray-900">{festival.USAGE_DAY_WEEK_AND_TIME || '정보 없음'}</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 mr-5 ring-1 ring-rose-100 shadow-sm">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div className="pt-2">
                      <span className="block text-xs font-bold uppercase tracking-widest text-gray-500">장소</span>
                      <span className="mt-1.5 block text-sm font-semibold text-gray-900">{festival.MAIN_PLACE || festival.PLACE}</span>
                      {festival.ADDR1 && (
                        <span className="block mt-1 text-xs text-gray-500">{festival.ADDR1} {festival.ADDR2}</span>
                      )}
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 mr-5 ring-1 ring-emerald-100 shadow-sm">
                      <Ticket className="h-6 w-6" />
                    </div>
                    <div className="pt-2">
                      <span className="block text-xs font-bold uppercase tracking-widest text-gray-500">이용 요금</span>
                      <span className="mt-1.5 block text-sm font-semibold text-gray-900 whitespace-pre-wrap">{festival.USAGE_AMOUNT || '무료'}</span>
                    </div>
                  </li>
                  {festival.CNTCT_TEL && (
                    <li className="flex items-start">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-purple-600 mr-5 ring-1 ring-purple-100 shadow-sm">
                        <Phone className="h-6 w-6" />
                      </div>
                      <div className="pt-2">
                        <span className="block text-xs font-bold uppercase tracking-widest text-gray-500">문의</span>
                        <span className="mt-1.5 block text-sm font-semibold text-gray-900">{festival.CNTCT_TEL}</span>
                      </div>
                    </li>
                  )}
                  {festival.HOMEPAGE_URL && (
                    <li className="flex items-start">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 mr-5 ring-1 ring-orange-100 shadow-sm">
                        <Globe className="h-6 w-6" />
                      </div>
                      <div className="pt-2">
                        <span className="block text-xs font-bold uppercase tracking-widest text-gray-500">홈페이지</span>
                        <a href={festival.HOMEPAGE_URL} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-block text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline break-all transition-colors">
                          공식 웹사이트 방문
                        </a>
                      </div>
                    </li>
                  )}
                </ul>
              </div>

              {(festival.TRFC_INFO || festival.MIDDLE_SIZE_RM1) && (
                <div>
                  <h3 className="font-bold text-xl mb-8 text-gray-900 tracking-wide border-t border-black/5 pt-10">추가 정보</h3>
                  <ul className="space-y-8">
                    {festival.TRFC_INFO && (
                      <li>
                        <span className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">교통 안내</span>
                        <span className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed block bg-white p-5 rounded-2xl ring-1 ring-black/5 shadow-sm">{festival.TRFC_INFO}</span>
                      </li>
                    )}
                    {festival.MIDDLE_SIZE_RM1 && (
                      <li>
                        <span className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">편의 시설</span>
                        <span className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed block bg-white p-5 rounded-2xl ring-1 ring-black/5 shadow-sm">{festival.MIDDLE_SIZE_RM1}</span>
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

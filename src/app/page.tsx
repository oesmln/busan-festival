import FestivalList from '@/components/FestivalList';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden px-6">
        <div className="absolute inset-0 z-[-1] flex items-center justify-center">
          <div className="h-[40rem] w-[40rem] rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="h-[30rem] w-[30rem] rounded-full bg-indigo-500/20 blur-[100px] -ml-20" />
        </div>
        <div className="container mx-auto max-w-7xl text-center">
          <h1 className="text-5xl font-black tracking-tighter text-gray-900 sm:text-7xl lg:text-8xl drop-shadow-sm">
            EXPERIENCE<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600">
              DYNAMIC BUSAN
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg sm:text-xl font-medium text-gray-600">
            화려한 밤바다와 함께 펼쳐지는 다채로운 축제의 향연.<br className="hidden sm:block" />
            당신의 마음을 사로잡을 특별한 순간을 찾아보세요.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-6 pb-24 max-w-7xl relative z-10">
        <FestivalList />
      </section>
    </div>
  );
}

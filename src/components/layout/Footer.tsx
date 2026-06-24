export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-slate-50 py-16">
      <div className="container mx-auto px-6 max-w-7xl text-center text-sm text-gray-500">
        <p className="font-medium text-gray-700">© {new Date().getFullYear()} Busan Festivals. All rights reserved.</p>
        <p className="mt-2 tracking-wide">데이터 출처: 공공데이터포털 (부산광역시 축제정보)</p>
      </div>
    </footer>
  );
}

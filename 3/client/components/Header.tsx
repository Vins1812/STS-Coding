import { Search, User, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full h-[110px] bg-vsk-lightgray px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-full max-w-[1510px] mx-auto">
        {/* Logo Section */}
        <div className="flex items-center gap-4">
          <div className="w-[57px] h-[57px] flex-shrink-0">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/d8495c8fb9e6013ea5dab8abfc1acd379626ecbb?width=114" 
              alt="VSKOMPUTER Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-[22px] font-normal">
            <span className="text-vsk-orange font-normal">VS</span>
            <span className="text-vsk-gray font-normal">KOMPUTER</span>
          </div>
        </div>

        {/* Search Section */}
        <div className="flex-1 max-w-[785px] mx-6 lg:mx-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari VGA Card"
              className="w-full h-[47px] px-8 text-[16px] font-light bg-vsk-searchgray rounded border-0 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] focus:outline-none focus:ring-2 focus:ring-vsk-orange"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
          </div>
        </div>

        {/* Auth Section */}
        <div className="flex items-center gap-4">
          <div className="w-[37px] h-[37px] flex-shrink-0">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/aaccd637e9fcea0faf44ee10085a3cc4274f93fa?width=74" 
              alt="Search Icon"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[35px] h-[45px] flex-shrink-0">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/97fa8c00bd93379b0f81f76af8c6c025c958647d?width=70" 
              alt="User Icon"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-[20px] font-bold text-black whitespace-nowrap">
            Masuk Daftar
          </div>
        </div>
      </div>
    </header>
  );
}

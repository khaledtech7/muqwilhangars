import { Phone, Instagram, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  // تعريف الروابط كمتغيرات
  const contactLinks = {
    phone: "tel:0552132619",
    whatsapp: "https://wa.me/966552132619",
    instagram: "https://www.instagram.com/lnjz796?igsh=dG9ueHRqbnM4djJt"
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/95 border-b border-primary/20 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">

          {/* الشعار + رقم الهاتف */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* الشعار */}
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="/icon/icon.webp"
                alt="شعار الموقع - مقاول هناجر الرياض"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                width="56"
                height="56"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              />
            </Link>

            {/* رقم الهاتف */}
            <a 
              href={contactLinks.phone}
              className="flex items-center gap-1 sm:gap-2 text-primary hover:text-primary/80 transition-colors group"
            >
              <span className="font-amiri font-bold text-base sm:text-lg md:text-xl tracking-wide">
                0552132619
              </span>
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
            </a>
          </div>

          {/* ✅ روابط القائمة */}
          <nav className="hidden lg:flex items-center gap-6 font-amiri font-bold text-[16px]">
            <Link to="/" className="text-primary hover:text-primary/80 transition-colors">الرئيسية</Link>
            <Link to="/warehouses-detail" className="text-gray-700 hover:text-primary transition-colors">هناجر ومستودعات</Link>
            <Link to="/canopies-detail" className="text-gray-700 hover:text-primary transition-colors">مظلات</Link>
            <Link to="/shutters-detail" className="text-gray-700 hover:text-primary transition-colors">سواتر</Link>
            <Link to="/sandwich-panel-detail" className="text-gray-700 hover:text-primary transition-colors">ساندوتش بانل</Link>
            <Link to="/fencing-detail" className="text-gray-700 hover:text-primary transition-colors">تحويش أراضي</Link>
            <Link to="/LaserShutters-detail" className="text-gray-700 hover:text-primary transition-colors">ساتر ليزر</Link>

          </nav>

          {/* ✅ الأيقونات والأزرار */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* أيقونة الإنستغرام */}
            <a 
              href={contactLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-primary transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-pink-50 transition-colors">
                <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </a>

            {/* زر طلب الآن */}
            <Button size="sm" variant="default" className="hidden sm:flex font-amiri text-sm sm:text-base px-4 py-2" asChild>
              <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">
                اطلب الآن
              </a>
            </Button>

            {/* ✅ زر القائمة للجوال */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-gray-700 hover:text-primary transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Menu className="w-6 h-6" />
              </div>
            </button>
          </div>
        </div>

        {/* ✅ القائمة الجوالية */}
        {isOpen && (
          <nav className="lg:hidden py-4 border-t border-primary/20 animate-fade-in-up bg-white/95 backdrop-blur-md rounded-b-2xl shadow-lg">
            <div className="flex flex-col gap-3 font-amiri font-bold text-[15px] sm:text-[17px] text-center">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-primary hover:text-primary/80 transition-colors py-2">الرئيسية</Link>
              <Link to="/warehouses-detail" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-primary transition-colors py-2">هناجر ومستودعات</Link>
              <Link to="/canopies-detail" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-primary transition-colors py-2">مظلات</Link>
              <Link to="/shutters-detail" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-primary transition-colors py-2">سواتر</Link>
              <Link to="/sandwich-panel-detail" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-primary transition-colors py-2">ساندوتش بانل</Link>
              <Link to="/fencing-detail" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-primary transition-colors py-2">تحويش أراضي</Link>
              <Link to="/LaserShutters-detail" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-primary transition-colors py-2">ساتر ليزر</Link>

              {/* زر طلب الآن في القائمة الجوالية */}
              <div className="pt-2 border-t border-gray-200 mt-2">
                <Button 
                  size="sm" 
                  variant="default" 
                  className="w-full font-amiri text-base py-3" 
                  asChild
                >
                  <a 
                    href={contactLinks.whatsapp} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                  >
                    تواصل عبر واتساب
                  </a>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
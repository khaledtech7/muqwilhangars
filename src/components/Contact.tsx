import { Card } from "./ui/card";
import { Phone, MessageCircle, Instagram, MapPin } from "lucide-react";

export const Contact = () => {
  // تعريف الروابط كمتغيرات لتسهيل التعديل مستقبلاً
  const contactInfo = {
    phone: "+966 55 213 2619",
    whatsapp: "https://wa.me/966552132619",
    instagram: "https://www.instagram.com/lnjz796?igsh=dG9ueHRqbnM4djJt",
    location: "https://goo.gl/maps/jjNkzMTqFDDf1BnK8?g_st=aw",
    address: "الموقع على الخريطة"
  };

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* عنوان القسم */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-4">
            اتصل بنا
          </h1>
          <p className="text-xl text-brown-700 max-w-2xl mx-auto leading-relaxed">
            نحن هنا لخدمتكم على مدار الساعة تواصل معنا الان
          </p>
        </div>

    {/* الكارد المصغر مع الأيقونات فقط بدون خلفية */}
  
  {/* أيقونات الاتصال - صف واحد بدون خلفية */}
  <div className="flex justify-between items-center gap-3 md:gap-4">
    
    {/* الهاتف */}
    <div className="flex-1">
      <a 
        href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} 
        className="flex flex-col items-center cursor-pointer w-full"
      >
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110">
          <Phone className="w-7 h-7 md:w-8 md:h-8 text-white" />
        </div>
      </a>
    </div>

    {/* واتساب */}
    <div className="flex-1">
      <a 
        href={contactInfo.whatsapp} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex flex-col items-center cursor-pointer w-full"
      >
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-600 flex items-center justify-center shadow-lg hover:bg-green-700 transition-all duration-300 hover:scale-110">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
            alt="WhatsApp" 
            className="w-7 h-7 md:w-8 md:h-8"
          />
        </div>
      </a>
    </div>

    {/* انستقرام */}
    <div className="flex-1">
      <a 
        href={contactInfo.instagram} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex flex-col items-center cursor-pointer w-full"
      >
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center shadow-lg hover:opacity-90 transition-all duration-300 hover:scale-110">
          <Instagram className="w-7 h-7 md:w-8 md:h-8 text-white" />
        </div>
      </a>
    </div>

    {/* الموقع */}
    <div className="flex-1">
      <a 
        href={contactInfo.location} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex flex-col items-center cursor-pointer w-full"
      >
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-blue-500 flex items-center justify-center shadow-lg hover:bg-blue-600 transition-all duration-300 hover:scale-110">
          <MapPin className="w-7 h-7 md:w-8 md:h-8 text-white" />
        </div>
      </a>
    </div>
  </div>
      </div>
    </section>
  );
};
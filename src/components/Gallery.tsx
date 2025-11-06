import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";
import { Play, Pause } from "lucide-react";
import { Button } from "./ui/button";

const galleryImages = [
  { src: "/Gallery/1.webp", alt: "صورة من معرض أعمالنا 1" },
  { src: "/Gallery/2.webp", alt: "صورة من معرض أعمالنا 2" },
  { src: "/Gallery/3.webp", alt: "صورة من معرض أعمالنا 3" },
  { src: "/Gallery/4.webp", alt: "صورة من معرض أعمالنا 4" },
  { src: "/Gallery/5.webp", alt: "صورة من معرض أعمالنا 5" },
  { src: "/Gallery/6.webp", alt: "صورة من معرض أعمالنا 6" },
  { src: "/Gallery/7.webp", alt: "صورة من معرض أعمالنا 7" },
  { src: "/Gallery/8.webp", alt: "صورة من معرض أعمالنا 8" },
  { src: "/Gallery/9.webp", alt: "صورة من معرض أعمالنا 9" },
  { src: "/Gallery/10.webp", alt: "صورة من معرض أعمالنا 10" },
  { src: "/Gallery/11.webp", alt: "صورة من معرض أعمالنا 11" },
  { src: "/Gallery/12.webp", alt: "صورة من معرض أعمالنا 12" },
];

export const Gallery = () => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: false })
  );

  React.useEffect(() => {
    if (!api) return;

    const updateCurrent = () => {
      requestAnimationFrame(() => {
        setCurrent(api.selectedScrollSnap());
      });
    };

    updateCurrent();

    api.on("select", updateCurrent);

    return () => {
      api.off("select", updateCurrent);
    };
  }, [api]);

  const toggleAutoplay = () => {
    if (!plugin.current) return;
    
    if (isPlaying) {
      plugin.current.stop();
      setIsPlaying(false);
    } else {
      plugin.current.reset();
      plugin.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-background to-background/95 font-amiri overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16 md:mb-20 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-4 sm:mb-6">
            اعمالنا بالصور 
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground/95 max-w-3xl mx-auto leading-relaxed px-4">
            نحن مؤسسة مقاولات متخصصة في <strong className="text-foreground font-semibold">تنفيذ أعمال الهناجر، المستودعات، المظلات، السواتر ليزر </strong> في الرياض وجميع مناطق المملكة. نمتلك خبرة طويلة وفريق عمل محترف، يضم مهندسين وفنيين مهرة يقدمون أفضل الحلول الإنشائية باستخدام <strong className="text-foreground font-semibold">خامات عالية الجودة وتقنيات حديثة</strong>.
          </p>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <Carousel
            setApi={setApi}
            plugins={[plugin.current]}
            opts={{ 
              direction: 'rtl', 
              align: 'center',
              loop: true,
              skipSnaps: false,
              duration: 25,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {galleryImages.map((image, index) => (
                <CarouselItem 
                  key={index} 
                  className="pl-2 md:pl-4 basis-full md:basis-4/5 lg:basis-3/4"
                >
                  <div className="p-1">
                    <div 
                      className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-muted to-muted/80 h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] cursor-pointer"
                      onClick={() => api?.scrollTo(index)}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="eager"
                        className={cn(
                          "w-full h-full object-cover transition-all duration-700",
                          current === index 
                            ? "scale-100 brightness-100" 
                            : "scale-95 brightness-90",
                          "group-hover:scale-110 group-hover:brightness-110"
                        )}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className={cn(
                        "absolute inset-0 ring-2 rounded-3xl transition-all duration-500",
                        current === index 
                          ? "ring-primary/50" 
                          : "ring-primary/0 group-hover:ring-primary/30"
                      )}></div>
                      
                      {/* رقم الصورة */}
                      <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-primary-foreground px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                        {index + 1} / {galleryImages.length}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex right-2 md:right-4 lg:-right-12 h-10 w-10 md:h-12 md:w-12 border-2 hover:scale-110 transition-transform bg-background/90 hover:bg-background backdrop-blur-sm shadow-lg" />
            <CarouselNext className="hidden sm:flex left-2 md:left-4 lg:-left-12 h-10 w-10 md:h-12 md:w-12 border-2 hover:scale-110 transition-transform bg-background/90 hover:bg-background backdrop-blur-sm shadow-lg" />
          </Carousel>
          
          {/* أزرار التحكم والمؤشرات */}
          <div className="flex flex-col items-center gap-4 mt-6 sm:mt-8">
            {/* زر التشغيل/الإيقاف */}
            <Button
              onClick={toggleAutoplay}
              variant="outline"
              size="sm"
              className="gap-2 bg-background/90 backdrop-blur-sm hover:bg-background shadow-lg border-2 hover:border-primary transition-all duration-300"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" />
                  <span>إيقاف العرض التلقائي</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>تشغيل العرض التلقائي</span>
                </>
              )}
            </Button>
            
            {/* مؤشرات الصور */}
            <div className="flex flex-wrap justify-center gap-2 px-4">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-500 relative",
                    current === index 
                      ? "w-10 bg-primary shadow-lg shadow-primary/50" 
                      : "w-2 bg-primary/30 hover:bg-primary/60 hover:w-4"
                  )}
                  aria-label={`الانتقال إلى الصورة ${index + 1}`}
                >
                  {current === index && (
                    <div className="absolute inset-0 bg-primary/30 rounded-full animate-pulse"></div>
                  )}
                </button>
              ))}
            </div>
            
            {/* عداد الصور */}
            <div className="text-muted-foreground text-sm font-medium">
              الصورة {current + 1} من {galleryImages.length}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
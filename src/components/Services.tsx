import React from 'react';
import { Card } from "./ui/card";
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

const services = [
  { title: "ابواب بديل الخشب", image: "/services/1.webp" },
  { title: "تحويش اراضي", image: "/services/2.webp" },
  { title: "تكسيات بديل الخشب", image: "/services/3.webp" },
  { title: "ساندوتش بانل", image: "/services/5.webp" },
  { title: "سواتر", image: "/services/6.webp" },
  { title: "مظلات", image: "/services/7.webp" },
  { title: "هناجر ومستودعات", image: "/services/8.webp" },
  { title: "ساتر ليزار", image: "/services/9.webp" },
];

export const Services = () => {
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
    <section
      id="services"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-background via-background/95 to-background font-amiri overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 animate-fade-in-up px-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-4 sm:mb-6">
            ماذا نقدم
          </h2>
          <p
            className="text-base sm:text-lg md:text-xl text-muted-foreground/95 max-w-3xl mx-auto leading-relaxed"
            style={{ animationDelay: "0.2s" }}
          >
            نقدم حلولًا متكاملة في مجال{" "}
            <strong className="text-foreground font-semibold">
              الهناجر والمستودعات – مظلات – سواتر ليزر – بديل الخشب – تكسيات – ساندوتش بانل والمقاولات العامة
            </strong>{" "}
            بأعلى معايير الجودة، سرعة الإنجاز، وتكلفة تنافسية تضمن رضا عملائنا.
          </p>
        </div>

        <div className="max-w-6xl mx-auto relative">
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
              {services.map((service, index) => (
                <CarouselItem 
                  key={index} 
                  className="pl-2 md:pl-4 basis-full sm:basis-4/5 md:basis-3/4 lg:basis-2/3"
                >
                  <div className="p-1">
                    <Card 
                      className="group overflow-hidden cursor-pointer border-2 border-primary/20 hover:border-primary shadow-lg hover:shadow-2xl rounded-3xl transition-all duration-500 bg-gradient-to-br from-background via-background/95 to-background/90 backdrop-blur-sm"
                      onClick={() => api?.scrollTo(index)}
                    >
                      <div className="relative aspect-[4/3] sm:aspect-video overflow-hidden rounded-3xl">
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="eager"
                          className={cn(
                            "w-full h-full object-cover transition-all duration-700",
                            current === index 
                              ? "scale-100 brightness-100" 
                              : "scale-95 brightness-90",
                            "group-hover:scale-110 group-hover:brightness-110"
                          )}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500"></div>
                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500"></div>
                        <h3 className="absolute bottom-6 sm:bottom-8 inset-x-6 text-center text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-wide drop-shadow-2xl transition-all duration-500 group-hover:translate-y-[-8px] group-hover:scale-105">
                          {service.title}
                        </h3>
                        
                        {/* رقم الخدمة */}
                        <div className={cn(
                          "absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-primary-foreground px-3 py-1 rounded-full text-sm font-bold shadow-lg transition-all duration-300",
                          current === index ? "scale-110" : "scale-100"
                        )}>
                          {index + 1}
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex left-2 md:left-4 lg:-left-12 h-10 w-10 md:h-12 md:w-12 border-2 hover:scale-110 transition-transform bg-background/90 hover:bg-background backdrop-blur-sm shadow-lg" />
            <CarouselNext className="hidden sm:flex right-2 md:right-4 lg:-right-12 h-10 w-10 md:h-12 md:w-12 border-2 hover:scale-110 transition-transform bg-background/90 hover:bg-background backdrop-blur-sm shadow-lg" />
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
            
            {/* مؤشرات الخدمات */}
            <div className="flex justify-center gap-2">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-500 relative",
                    current === index 
                      ? "w-10 bg-primary shadow-lg shadow-primary/50" 
                      : "w-2 bg-primary/30 hover:bg-primary/60 hover:w-4"
                  )}
                  aria-label={`الانتقال إلى الخدمة ${index + 1}`}
                >
                  {current === index && (
                    <div className="absolute inset-0 bg-primary/30 rounded-full animate-pulse"></div>
                  )}
                </button>
              ))}
            </div>
            
            {/* عداد الخدمات */}
            <div className="text-muted-foreground text-sm font-medium">
              الخدمة {current + 1} من {services.length}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
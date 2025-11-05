import { Link } from "wouter";
import { Music, Mic2, Video, ArrowRight, CheckCircle2, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import type { CmsContent } from "@shared/schema";
import heroImage from "@assets/generated_images/Warm_Audio_WA-47_microphone_closeup_3054e6fe.png";
import equipmentImage from "@assets/generated_images/Yamaha_HS8_studio_monitors_d1470a56.png";
import recordingBoothImage from "@assets/generated_images/Apollo_Twin_X_audio_interface_8905cd94.png";
import synthImage from "@assets/generated_images/Synthesizer_keyboard_with_controls_c7b4f573.png";
import videoSetupImage from "@assets/generated_images/Video_camera_production_setup_199f7c64.png";

export default function Home() {
  const { data: cmsContent = [] } = useQuery<CmsContent[]>({
    queryKey: ["/api/cms/content", "home"],
    queryFn: () => fetch("/api/cms/content?page=home").then(r => r.json()),
  });

  const getCmsValue = (section: string, key: string, fallback: string = "") => {
    return cmsContent.find(c => c.section === section && c.contentKey === key)?.contentValue || fallback;
  };
  const services = [
    {
      icon: Mic2,
      title: getCmsValue("services", "service_1_title", "Snimanje & Mix/Master"),
      description: getCmsValue("services", "service_1_description", "Profesionalno snimanje vokala i instrumenata u akustički tretiranom studiju"),
      features: [
        "Warm Audio WA-47 mikrofon za kristalno čist zvuk",
        "Apollo Twin X interface i UAD plugin suite",
        "Yamaha HS8 monitori za precizan mix",
        "Finalni fajlovi u WAV i MP3 formatu"
      ],
      image: recordingBoothImage
    },
    {
      icon: Music,
      title: getCmsValue("services", "service_2_title", "Instrumentali & Gotove Pesme"),
      description: getCmsValue("services", "service_2_description", "Kreiranje originalnih bitova i kompletna produkcija vaših pesama"),
      features: [
        "Profesionalni synthesizeri i MIDI kontroleri",
        "Produkcija od ideje do finalnog miksa",
        "Raznovrsni žanrovi (Hip-Hop, Pop, R&B, Trap)",
        "Ekskluzivna i neekskluzivna prava"
      ],
      image: synthImage
    },
    {
      icon: Video,
      title: getCmsValue("services", "service_3_title", "Video Produkcija"),
      description: getCmsValue("services", "service_3_description", "Snimanje i editing profesionalnih muzičkih spotova"),
      features: [
        "4K video snimanje sa profesionalnom opremom",
        "Kreativni koncept i scenario",
        "Color grading i post-produkcija",
        "Finalni video optimizovan za YouTube i socijalne mreže"
      ],
      image: videoSetupImage
    }
  ];

  const whyChooseUs = [
    "Preko 5 godina iskustva u muzičkoj produkciji",
    "Profesionalna oprema (WA-47, Apollo Twin X, HS8)",
    "Universal Audio plugin suite i vrhunski processing",
    "Individualan pristup svakom klijentu",
    "Fleksibilni termini i prilagođeni paketi"
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30">
            <Headphones className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-white" data-testid="text-location">Beograd, Srbija</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-white tracking-tight font-[Montserrat]" data-testid="text-studio-name">
            {getCmsValue("hero", "title", "Studio LeFlow")}
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl mb-4 text-white/90 max-w-3xl mx-auto font-light">
            {getCmsValue("hero", "subtitle", "Profesionalna Muzička Produkcija")}
          </p>
          
          <p className="text-lg md:text-xl mb-12 text-white/70 max-w-2xl mx-auto">
            {getCmsValue("hero", "description", "Mix • Master • Instrumentali • Video Produkcija")}
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/kontakt">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-primary hover:bg-primary border border-primary-border backdrop-blur-md"
                data-testid="button-book-session"
              >
                Zakažite Sesiju
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 backdrop-blur-md bg-white/10 text-white border-white/30 hover:bg-white/20"
              data-testid="button-view-services"
              onClick={() => {
                const element = document.getElementById("usluge");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
            >
              Pogledajte Usluge
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-background" id="usluge">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight" data-testid="text-services-title">
              Naše Usluge
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pružamo kompletne usluge muzičke i video produkcije, od ideje do finalnog proizvoda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover-elevate" data-testid={`card-service-${index}`}>
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3" data-testid={`text-service-title-${index}`}>
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={equipmentImage} 
                alt="Studio oprema"
                className="rounded-xl shadow-2xl w-full"
              />
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight" data-testid="text-why-choose-title">
                Zašto Izabrati Studio LeFlow?
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8">
                Naš studio kombinuje najsavremeniju tehnologiju sa kreativnim pristupom i stručnošću, 
                pružajući vam profesionalnu produkciju koja će istaći vaš muzički rad.
              </p>
              
              <ul className="space-y-4 mb-8">
                {whyChooseUs.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3" data-testid={`text-reason-${index}`}>
                    <CheckCircle2 className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-lg">{reason}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/kontakt">
                <Button size="lg" className="text-lg" data-testid="button-contact-us">
                  Kontaktirajte Nas
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight" data-testid="text-cta-title">
            {getCmsValue("cta", "title", "Spremni za Vašu Sledeću Produkciju?")}
          </h2>
          
          <p className="text-xl mb-12 text-primary-foreground/90">
            {getCmsValue("cta", "description", "Zakažite besplatnu konsultaciju i razgovarajmo o vašoj muzičkoj viziji")}
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/kontakt">
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 bg-white/10 text-primary-foreground border-white/30 hover:bg-white/20 backdrop-blur-md"
                data-testid="button-cta-book"
              >
                Zakažite Sesiju
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/pravila">
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6 bg-white/10 text-primary-foreground border-white/30 hover:bg-white/20 backdrop-blur-md"
                data-testid="button-view-terms"
              >
                Pogledajte Pravila
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

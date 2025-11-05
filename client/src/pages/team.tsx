import { Users, Instagram, Mic2, Headphones, Video, Zap } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { CmsContent } from "@shared/schema";
import leflowImage from "@assets/image_1762303735569.png";
import dicviImage from "@assets/image_1762303783224.png";
import kuleImage from "@assets/image_1762303820348.png";
import culiImage from "@assets/image_1762303853641.png";

export default function Team() {
  const { data: cmsContent = [] } = useQuery<CmsContent[]>({
    queryKey: ["/api/cms/content", "team"],
    queryFn: () => fetch("/api/cms/content?page=team").then(r => r.json()),
  });

  const getCmsValue = (section: string, key: string, fallback: string = "") => {
    return cmsContent.find(c => c.section === section && c.contentKey === key)?.contentValue || fallback;
  };
  const teamMembers = [
    {
      name: getCmsValue("members", "member_1_name", "Aleksa Čomor"),
      alias: "LeFlow",
      role: getCmsValue("members", "member_1_role", "CEO & Founder"),
      positions: getCmsValue("members", "member_1_description", "Producent • Tekstopisac • Video Editing").split(" • ").filter(p => p),
      instagram: getCmsValue("members", "member_1_instagram", "https://www.instagram.com/proddiflow/"),
      instagramHandle: "@proddiflow",
      initials: "AČ",
      image: leflowImage,
      featured: true
    },
    {
      name: getCmsValue("members", "member_2_name", "Matija Kalajdžić"),
      alias: "Kule",
      role: getCmsValue("members", "member_2_role", "Menadžment & Marketing"),
      positions: getCmsValue("members", "member_2_description", "Snimanje Spotova • Video Editing • Administrator Finansija • Co-Producer").split(" • ").filter(p => p),
      instagram: getCmsValue("members", "member_2_instagram", "https://www.instagram.com/Kulejee"),
      instagramHandle: "@Kulejee",
      initials: "MK",
      image: kuleImage,
      featured: false
    },
    {
      name: getCmsValue("members", "member_3_name", "Mihailo Vidić"),
      alias: "Dicvi",
      role: getCmsValue("members", "member_3_role", "Co-Producer"),
      positions: getCmsValue("members", "member_3_description", "Tekstopisac").split(" • ").filter(p => p),
      instagram: getCmsValue("members", "member_3_instagram", "https://www.instagram.com/mihailo.vidic"),
      instagramHandle: "@mihailo.vidic",
      initials: "MV",
      image: dicviImage,
      featured: false
    },
    {
      name: getCmsValue("members", "member_4_name", "Aleksandar Ćulibrk"),
      alias: "Culi",
      role: getCmsValue("members", "member_4_role", "Tekstopisac"),
      positions: getCmsValue("members", "member_4_description", "").split(" • ").filter(p => p),
      instagram: getCmsValue("members", "member_4_instagram", "https://www.instagram.com/aleksandarr.c"),
      instagramHandle: "@aleksandarr.c",
      initials: "AĆ",
      image: culiImage,
      featured: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="mb-6 inline-flex items-center gap-2 flex-wrap px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Upoznajte Nas</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight font-[Montserrat]" data-testid="text-team-title">
              Naš Tim
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kreativni tim profesionalaca posvećenih izvrsnosti u muzičkoj i video produkciji
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card 
                key={index} 
                className={`hover-elevate transition-all duration-300 ${
                  member.featured ? 'md:col-span-2' : ''
                }`}
                data-testid={`card-team-${member.alias.toLowerCase()}`}
              >
                <CardHeader className="flex flex-row items-start justify-between gap-4 flex-wrap space-y-0 pb-4">
                  <div className="flex items-start gap-4 flex-wrap flex-1">
                    <Avatar className="w-16 h-16 border-2 border-primary/20">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback className="bg-primary/10 text-primary text-lg font-bold">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="text-2xl font-bold" data-testid={`text-name-${member.alias.toLowerCase()}`}>
                          {member.name}
                        </h3>
                        <Badge variant="secondary" className="text-sm" data-testid={`badge-alias-${member.alias.toLowerCase()}`}>
                          {member.alias}
                        </Badge>
                      </div>
                      
                      <p className="text-primary font-semibold mb-1" data-testid={`text-role-${member.alias.toLowerCase()}`}>
                        {member.role}
                      </p>
                      
                      {member.positions.length > 0 && (
                        <p className="text-sm text-muted-foreground" data-testid={`text-positions-${member.alias.toLowerCase()}`}>
                          {member.positions.join(" • ")}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                  >
                    <a 
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 flex-wrap"
                      data-testid={`link-instagram-${member.alias.toLowerCase()}`}
                    >
                      <Instagram className="w-4 h-4" />
                      <span className="hidden sm:inline text-sm">{member.instagramHandle}</span>
                    </a>
                  </Button>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Card className="max-w-3xl mx-auto bg-primary/5 border-primary/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4">Pridružite Se Našoj Kreativnoj Porodici</h2>
                <p className="text-muted-foreground mb-6">
                  Radimo sa talentovanim artistima iz cele Srbije i regiona. Vaša vizija, naša ekspertiza.
                </p>
                <div className="flex flex-wrap gap-3 justify-center text-sm">
                  <Badge variant="outline">
                    <Mic2 className="w-3 h-3 mr-1.5" />
                    Profesionalan pristup
                  </Badge>
                  <Badge variant="outline">
                    <Headphones className="w-3 h-3 mr-1.5" />
                    Vrhunska oprema
                  </Badge>
                  <Badge variant="outline">
                    <Video className="w-3 h-3 mr-1.5" />
                    Kompletna produkcija
                  </Badge>
                  <Badge variant="outline">
                    <Zap className="w-3 h-3 mr-1.5" />
                    Brza realizacija
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

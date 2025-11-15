import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Eye, Award, CheckCircle, TrendingUp, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".page-header", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.utils.toArray(".fade-in-section").forEach((section: any) => {
        gsap.from(section, {
          y: 50,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils.toArray(".timeline-item").forEach((item: any, index) => {
        gsap.from(item, {
          x: index % 2 === 0 ? -50 : 50,
          opacity: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const milestones = [
    {
      year: "2018",
      title: "Company Founded",
      description: "Dev Filter Technology established with a vision to revolutionize industrial filtration.",
    },
    {
      year: "2019",
      title: "ISO 9001 Certification",
      description: "Achieved ISO 9001 certification, ensuring consistent quality across all products.",
    },
    {
      year: "2020",
      title: "Product Line Expansion",
      description: "Launched comprehensive range of HEPA filters and dust collection systems.",
    },
    {
      year: "2021",
      title: "International Growth",
      description: "Expanded operations globally, serving clients across multiple continents.",
    },
    {
      year: "2023",
      title: "Innovation Award",
      description: "Recognized for breakthrough filtration technology and environmental impact.",
    },
    {
      year: "2024",
      title: "Sustainability Initiative",
      description: "Launched eco-friendly product line with recyclable materials and reduced energy consumption.",
    },
  ];

  const certifications = [
    { name: "ISO 9001:2015", description: "Quality Management Systems" },
    { name: "ISO 14001", description: "Environmental Management" },
    { name: "OHSAS 18001", description: "Occupational Health & Safety" },
    { name: "EPA Compliant", description: "Environmental Protection Standards" },
  ];

  const values = [
    {
      icon: Award,
      title: "Quality Excellence",
      description: "Uncompromising commitment to superior product quality and performance.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Innovation",
      description: "Advancing filtration technology through research and development.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Building lasting partnerships through exceptional service and support.",
    },
  ];

  return (
    <div ref={containerRef} className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <div className="page-header text-center mb-16">
          <Badge className="mb-4" data-testid="badge-about-page">About Us</Badge>
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-chart-2 bg-clip-text text-transparent" data-testid="text-about-page-title">
            Filtration Experts You Can Trust
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-page-description">
            Dev Filter Technology has been at the forefront of industrial filtration innovation, 
            delivering cutting-edge solutions that protect your processes and the environment.
          </p>
        </div>

        {/* Company Overview */}
        <section className="fade-in-section mb-24">
          <Card className="border-card-border overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-heading font-bold mb-4" data-testid="text-overview-title">
                    Who We Are
                  </h2>
                  <p className="text-muted-foreground mb-4" data-testid="text-overview-p1">
                    Dev Filter Technology is a leading manufacturer and supplier of premium industrial 
                    filtration systems. With years of expertise in air and liquid filtration, we serve 
                    diverse industries ranging from pharmaceuticals to heavy manufacturing.
                  </p>
                  <p className="text-muted-foreground" data-testid="text-overview-p2">
                    Our team of engineers and technical experts work closely with clients to design, 
                    implement, and maintain filtration solutions that meet the most stringent performance 
                    and compliance requirements.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-chart-2/10 text-center">
                    <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-projects">500+</div>
                    <div className="text-sm text-muted-foreground">Projects Completed</div>
                  </div>
                  <div className="p-6 rounded-lg bg-gradient-to-br from-chart-2/10 to-primary/10 text-center">
                    <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-clients">200+</div>
                    <div className="text-sm text-muted-foreground">Happy Clients</div>
                  </div>
                  <div className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-chart-2/10 text-center">
                    <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-countries">25+</div>
                    <div className="text-sm text-muted-foreground">Countries Served</div>
                  </div>
                  <div className="p-6 rounded-lg bg-gradient-to-br from-chart-2/10 to-primary/10 text-center">
                    <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-uptime">99.9%</div>
                    <div className="text-sm text-muted-foreground">System Uptime</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Mission & Vision */}
        <section className="fade-in-section mb-24">
          <div className="text-center mb-12">
            <Badge className="mb-4" data-testid="badge-mission-vision">Our Purpose</Badge>
            <h2 className="text-4xl font-heading font-bold" data-testid="text-mission-vision-title">
              Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-card-border hover-elevate transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-4" data-testid="text-mission-title">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed" data-testid="text-mission-description">
                  To provide world-class filtration solutions that protect industrial processes, 
                  ensure compliance with environmental standards, and contribute to a cleaner, 
                  safer working environment for all.
                </p>
              </CardContent>
            </Card>

            <Card className="border-card-border hover-elevate transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold mb-4" data-testid="text-vision-title">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed" data-testid="text-vision-description">
                  To be the global leader in industrial filtration innovation, setting new standards 
                  for efficiency, sustainability, and customer satisfaction while driving positive 
                  environmental impact.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Core Values */}
        <section className="fade-in-section mb-24">
          <div className="text-center mb-12">
            <Badge className="mb-4" data-testid="badge-values">Our Values</Badge>
            <h2 className="text-4xl font-heading font-bold" data-testid="text-values-title">
              What Drives Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-card-border hover-elevate active-elevate-2 transition-all duration-300 text-center"
                data-testid={`card-value-${index}`}
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-4" data-testid={`text-value-title-${index}`}>
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-value-description-${index}`}>
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="fade-in-section mb-24">
          <div className="text-center mb-12">
            <Badge className="mb-4" data-testid="badge-timeline">Our Journey</Badge>
            <h2 className="text-4xl font-heading font-bold mb-4" data-testid="text-timeline-title">
              Milestones & Achievements
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-timeline-description">
              A history of innovation, growth, and excellence in industrial filtration.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border hidden md:block"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`timeline-item flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  data-testid={`timeline-item-${index}`}
                >
                  <div className="flex-1"></div>
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg border-4 border-background">
                      {milestone.year.slice(2)}
                    </div>
                  </div>
                  <div className="flex-1">
                    <Card className="border-card-border hover-elevate transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="text-sm text-primary font-semibold mb-2" data-testid={`text-milestone-year-${index}`}>
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-heading font-bold mb-2" data-testid={`text-milestone-title-${index}`}>
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground" data-testid={`text-milestone-description-${index}`}>
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="fade-in-section">
          <div className="text-center mb-12">
            <Badge className="mb-4" data-testid="badge-certifications">Certifications</Badge>
            <h2 className="text-4xl font-heading font-bold mb-4" data-testid="text-certifications-title">
              Quality & Compliance
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-certifications-description">
              Our commitment to excellence is validated by international certifications and standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className="border-card-border hover-elevate active-elevate-2 transition-all duration-300"
                data-testid={`card-certification-${index}`}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-chart-2/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2" data-testid={`text-cert-name-${index}`}>
                    {cert.name}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`text-cert-description-${index}`}>
                    {cert.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

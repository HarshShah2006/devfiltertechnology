import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Factory, Leaf, Shield, Users, Zap, Award, Globe, TrendingUp } from "lucide-react";
import { PRODUCTS } from "@shared/schema";

import filterBagsImg from "@assets/generated_images/Industrial_filter_bags_product_ce178ac8.png";
import filterCagesImg from "@assets/generated_images/Metal_filter_cages_product_e9c5ac4f.png";
import filterCartridgesImg from "@assets/generated_images/Pleated_filter_cartridges_product_83cc4af6.png";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const floatingImg1Ref = useRef<HTMLImageElement>(null);
  const floatingImg2Ref = useRef<HTMLImageElement>(null);
  const floatingImg3Ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Hero animations
    const ctx = gsap.context(() => {
      gsap.from(".hero-title", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".hero-subtitle", {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      });

      gsap.from(".hero-cta", {
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        ease: "power3.out",
      });

      // Floating product images
      if (floatingImg1Ref.current) {
        gsap.from(floatingImg1Ref.current, {
          scale: 0.8,
          opacity: 0,
          duration: 1.2,
          delay: 0.8,
          ease: "back.out(1.4)",
        });
        gsap.to(floatingImg1Ref.current, {
          y: -20,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (floatingImg2Ref.current) {
        gsap.from(floatingImg2Ref.current, {
          scale: 0.8,
          opacity: 0,
          duration: 1.2,
          delay: 1,
          ease: "back.out(1.4)",
        });
        gsap.to(floatingImg2Ref.current, {
          y: -15,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (floatingImg3Ref.current) {
        gsap.from(floatingImg3Ref.current, {
          scale: 0.8,
          opacity: 0,
          duration: 1.2,
          delay: 1.2,
          ease: "back.out(1.4)",
        });
        gsap.to(floatingImg3Ref.current, {
          y: -25,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Scroll-triggered animations
      gsap.utils.toArray(".fade-in-section").forEach((section: any) => {
        gsap.from(section, {
          y: 50,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.utils.toArray(".stagger-item").forEach((item: any) => {
        gsap.from(item, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const featuredProducts = PRODUCTS.slice(0, 3);
  const whyChooseUs = [
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "ISO 9001 certified manufacturing processes ensure consistent, reliable performance.",
    },
    {
      icon: Zap,
      title: "Energy Efficient",
      description: "Low pressure drop designs reduce energy consumption and operating costs.",
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Technical expertise and 24/7 customer service for all your filtration needs.",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Sustainable filtration solutions that protect both your process and the environment.",
    },
  ];

  const industries = [
    { icon: Factory, name: "Manufacturing" },
    { icon: Award, name: "Pharmaceuticals" },
    { icon: Globe, name: "Chemical Processing" },
    { icon: TrendingUp, name: "Food & Beverage" },
  ];

  const testimonials = [
    {
      quote: "Dev Filter Technology transformed our dust collection system. The efficiency gains have been remarkable.",
      author: "John Smith",
      company: "ABC Manufacturing",
      rating: 5,
    },
    {
      quote: "Outstanding product quality and technical support. Their HEPA filters exceeded our clean room requirements.",
      author: "Sarah Johnson",
      company: "PharmaTech Industries",
      rating: 5,
    },
    {
      quote: "Reliable, efficient, and cost-effective filtration solutions. We've been partners for over 5 years.",
      author: "Michael Chen",
      company: "Global Processing Corp",
      rating: 5,
    },
  ];

  return (
    <div ref={heroRef} className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        
        {/* Floating Product Images */}
        <img
          ref={floatingImg1Ref}
          src={filterBagsImg}
          alt="Filter Bags"
          className="absolute top-20 left-10 w-48 h-48 object-contain opacity-20 hidden lg:block"
          data-testid="img-hero-float-1"
        />
        <img
          ref={floatingImg2Ref}
          src={filterCagesImg}
          alt="Filter Cages"
          className="absolute bottom-32 right-20 w-56 h-56 object-contain opacity-20 hidden lg:block"
          data-testid="img-hero-float-2"
        />
        <img
          ref={floatingImg3Ref}
          src={filterCartridgesImg}
          alt="Filter Cartridges"
          className="absolute top-1/3 right-10 w-40 h-40 object-contain opacity-15 hidden lg:block"
          data-testid="img-hero-float-3"
        />

        <div className="max-w-7xl mx-auto px-6 py-32 text-center relative z-10">
          <div className="hero-title">
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-chart-2 bg-clip-text text-transparent" data-testid="text-hero-title">
              Premium Industrial
              <br />
              Filtration Solutions
            </h1>
          </div>
          
          <div className="hero-subtitle">
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8" data-testid="text-hero-subtitle">
              Leading provider of high-performance filtration systems for air and liquid applications. 
              Engineered for efficiency, reliability, and compliance.
            </p>
          </div>

          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 text-lg px-8" data-testid="button-explore-products">
                Explore Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 backdrop-blur-sm" data-testid="button-get-consultation">
                Get Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 fade-in-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-about">About Dev Filter Technology</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6" data-testid="text-about-title">
              Filtration Excellence Since Day One
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-description">
              We specialize in designing, manufacturing, and delivering premium filtration solutions 
              that meet the most demanding industrial requirements. Our commitment to quality, 
              innovation, and customer satisfaction sets us apart.
            </p>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-24 bg-gradient-to-b from-background to-card/30 fade-in-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-products">Featured Products</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6" data-testid="text-products-title">
              Industry-Leading Filtration Products
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <Card
                key={product.id}
                className="stagger-item group hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-lg overflow-hidden border-card-border"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`card-product-${product.slug}`}
              >
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary/5 to-chart-2/5">
                  <img
                    src={`/@assets/generated_images/${product.image}`}
                    alt={product.name}
                    className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-300"
                    data-testid={`img-product-${product.slug}`}
                  />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit mb-2">{product.category}</Badge>
                  <CardTitle className="text-2xl" data-testid={`text-product-name-${product.slug}`}>{product.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4" data-testid={`text-product-tagline-${product.slug}`}>
                    {product.tagline}
                  </p>
                  <Link href={`/products/${product.slug}`}>
                    <Button variant="outline" className="w-full group" data-testid={`button-learn-more-${product.slug}`}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" variant="outline" data-testid="button-view-all-products">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 fade-in-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-why-choose">Why Choose Us</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6" data-testid="text-why-choose-title">
              Excellence in Every Filter
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card
                key={index}
                className="stagger-item text-center hover-elevate active-elevate-2 transition-all duration-300 border-card-border"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`card-feature-${index}`}
              >
                <CardContent className="pt-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3" data-testid={`text-feature-title-${index}`}>{item.title}</h3>
                  <p className="text-muted-foreground" data-testid={`text-feature-description-${index}`}>{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-24 bg-gradient-to-b from-background to-card/30 fade-in-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-industries">Industries We Serve</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6" data-testid="text-industries-title">
              Trusted Across Industries
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-industries-description">
              From pharmaceuticals to heavy manufacturing, our filtration solutions 
              meet the unique challenges of diverse industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <Card
                key={index}
                className="stagger-item hover-elevate active-elevate-2 transition-all duration-300 border-card-border"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`card-industry-${index}`}
              >
                <CardContent className="p-8 text-center">
                  <industry.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg" data-testid={`text-industry-name-${index}`}>{industry.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 fade-in-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="mb-4" data-testid="badge-testimonials">Client Testimonials</Badge>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6" data-testid="text-testimonials-title">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="stagger-item backdrop-blur-sm bg-card/50 border-card-border hover-elevate transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`card-testimonial-${index}`}
              >
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <CheckCircle key={i} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic" data-testid={`text-testimonial-quote-${index}`}>
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="font-semibold" data-testid={`text-testimonial-author-${index}`}>{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-company-${index}`}>{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary/10 via-chart-2/10 to-primary/10 fade-in-section">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6" data-testid="text-cta-title">
            Ready to Improve Your Filtration?
          </h2>
          <p className="text-xl text-muted-foreground mb-8" data-testid="text-cta-description">
            Contact us today for a free consultation and discover how our filtration 
            solutions can optimize your operations.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 text-lg px-8" data-testid="button-contact-cta">
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

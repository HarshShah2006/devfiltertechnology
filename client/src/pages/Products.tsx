import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@shared/schema";

gsap.registerPlugin(ScrollTrigger);

export default function Products() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".page-header", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.utils.toArray(".product-card").forEach((card: any, index) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <div className="page-header text-center mb-16">
          <Badge className="mb-4" data-testid="badge-products-page">Our Products</Badge>
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-chart-2 bg-clip-text text-transparent" data-testid="text-products-page-title">
            Premium Filtration Solutions
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-products-page-description">
            Explore our comprehensive range of industrial filtration products, 
            each engineered for superior performance and reliability.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <Card
              key={product.id}
              className="product-card group hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-xl overflow-hidden border-card-border"
              data-testid={`card-product-${product.slug}`}
            >
              <div className="relative h-72 overflow-hidden bg-gradient-to-br from-primary/5 to-chart-2/5">
                <img
                  src={`/@assets/generated_images/${product.image}`}
                  alt={product.name}
                  className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-500"
                  data-testid={`img-product-${product.slug}`}
                />
              </div>
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-2">{product.category}</Badge>
                <CardTitle className="text-2xl group-hover:text-primary transition-colors" data-testid={`text-product-name-${product.slug}`}>
                  {product.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 line-clamp-2" data-testid={`text-product-tagline-${product.slug}`}>
                  {product.tagline}
                </p>
                <Link href={`/products/${product.slug}`}>
                  <Button variant="default" className="w-full group bg-gradient-to-r from-primary to-chart-2" data-testid={`button-view-details-${product.slug}`}>
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center p-12 rounded-lg bg-gradient-to-r from-primary/10 via-chart-2/10 to-primary/10 border border-card-border">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4" data-testid="text-cta-title">
            Need Help Choosing the Right Filter?
          </h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto" data-testid="text-cta-description">
            Our filtration experts are ready to help you find the perfect solution for your application.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-gradient-to-r from-primary to-chart-2 hover:opacity-90" data-testid="button-contact-experts">
              Contact Our Experts
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

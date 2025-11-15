import { useEffect, useRef } from "react";
import { useRoute, Link } from "wouter";
import { gsap } from "gsap";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { PRODUCTS } from "@shared/schema";

export default function ProductDetails() {
  const [, params] = useRoute("/products/:slug");
  const containerRef = useRef<HTMLDivElement>(null);

  const product = PRODUCTS.find((p) => p.slug === params?.slug);

  useEffect(() => {
    if (!product) return;

    const ctx = gsap.context(() => {
      gsap.from(".product-image", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.4)",
      });

      gsap.from(".product-header", {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      });

      gsap.from(".product-content", {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-heading font-bold mb-4" data-testid="text-not-found">Product Not Found</h1>
          <Link href="/products">
            <Button data-testid="button-back-to-products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Button */}
        <Link href="/products">
          <Button variant="ghost" className="mb-8" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="product-image">
            <Card className="overflow-hidden border-card-border">
              <div className="relative h-96 lg:h-[500px] bg-gradient-to-br from-primary/5 to-chart-2/5 flex items-center justify-center p-8">
                <img
                  src={`/@assets/generated_images/${product.image}`}
                  alt={product.name}
                  className="w-full h-full object-contain"
                  data-testid="img-product-detail"
                />
              </div>
            </Card>
          </div>

          {/* Product Info */}
          <div className="product-header">
            <Badge className="mb-4" data-testid="badge-category">{product.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4" data-testid="text-product-name">
              {product.name}
            </h1>
            <p className="text-xl text-muted-foreground mb-6" data-testid="text-product-tagline">
              {product.tagline}
            </p>
            <p className="text-lg mb-8 leading-relaxed" data-testid="text-product-description">
              {product.description}
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-gradient-to-r from-primary to-chart-2 hover:opacity-90" data-testid="button-request-quote">
                Request a Quote
              </Button>
            </Link>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <div className="product-content">
          <Tabs defaultValue="features" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8" data-testid="tabs-product-info">
              <TabsTrigger value="features" data-testid="tab-features">Features</TabsTrigger>
              <TabsTrigger value="technical" data-testid="tab-technical">Technical Details</TabsTrigger>
              <TabsTrigger value="applications" data-testid="tab-applications">Applications</TabsTrigger>
            </TabsList>

            <TabsContent value="features" className="space-y-4">
              <Card className="border-card-border">
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-heading font-bold mb-6" data-testid="text-features-title">
                    Key Features
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex gap-3" data-testid={`feature-item-${index}`}>
                        <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-muted-foreground">{feature}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="technical">
              <Card className="border-card-border">
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-heading font-bold mb-6" data-testid="text-technical-title">
                    Technical Specifications
                  </h2>
                  <div className="space-y-4">
                    {product.technicalDetails.map((detail, index) => (
                      <div
                        key={index}
                        className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-md bg-muted/30 hover-elevate"
                        data-testid={`technical-item-${index}`}
                      >
                        <span className="font-semibold mb-2 md:mb-0">{detail.label}</span>
                        <span className="text-muted-foreground">{detail.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="applications">
              <Card className="border-card-border">
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-heading font-bold mb-6" data-testid="text-applications-title">
                    Ideal Applications
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.applications.map((application, index) => (
                      <div
                        key={index}
                        className="flex gap-3 p-4 rounded-md bg-gradient-to-br from-primary/5 to-chart-2/5 hover-elevate"
                        data-testid={`application-item-${index}`}
                      >
                        <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                        <p className="font-medium">{application}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products CTA */}
        <div className="mt-16 text-center p-12 rounded-lg bg-gradient-to-r from-primary/10 via-chart-2/10 to-primary/10 border border-card-border">
          <h2 className="text-3xl font-heading font-bold mb-4" data-testid="text-related-cta-title">
            Interested in Other Solutions?
          </h2>
          <p className="text-lg text-muted-foreground mb-6" data-testid="text-related-cta-description">
            Explore our full range of filtration products to find the perfect fit for your needs.
          </p>
          <Link href="/products">
            <Button size="lg" variant="outline" data-testid="button-view-all">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

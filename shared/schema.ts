import { z } from "zod";
import { createInsertSchema } from "drizzle-zod";

// Contact Form Schema
export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  description: z.string().min(10, "Please provide more details"),
});

export type ContactForm = z.infer<typeof contactFormSchema>;

// Product Data Structure
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  technicalDetails: {
    label: string;
    value: string;
  }[];
  applications: string[];
}

// Products Database (in-memory for this implementation)
export const PRODUCTS: Product[] = [
  {
    id: "filter-bags",
    name: "Filter Bags",
    slug: "filter-bags",
    category: "Dust Filtration",
    tagline: "High-efficiency fabric filtration for industrial dust collection",
    description: "Our premium filter bags are engineered for superior particulate capture in demanding industrial environments. Constructed from advanced filter media, these bags deliver exceptional filtration efficiency while maintaining optimal airflow and extended service life.",
    image: "Industrial_filter_bags_product_ce178ac8.png",
    features: [
      "Advanced multi-layer filtration media for superior dust capture",
      "Reinforced seams and construction for durability",
      "High dust holding capacity reduces maintenance frequency",
      "Temperature resistant up to 260°C (500°F)",
      "Available in various sizes and materials",
      "Easy installation and replacement"
    ],
    technicalDetails: [
      { label: "Filter Efficiency", value: "99.9% @ 0.3 microns" },
      { label: "Material Options", value: "Polyester, Nomex, PTFE, Fiberglass" },
      { label: "Temperature Range", value: "-40°C to 260°C" },
      { label: "Airflow Capacity", value: "Up to 1000 CFM per bag" },
      { label: "Dimensions", value: "Custom sizes available" },
      { label: "Certification", value: "ISO 9001 certified manufacturing" }
    ],
    applications: [
      "Cement and mining operations",
      "Power generation facilities",
      "Steel and metal processing",
      "Chemical and pharmaceutical industries",
      "Woodworking and furniture manufacturing",
      "Food and beverage processing"
    ]
  },
  {
    id: "filter-cages",
    name: "Filter Cages",
    slug: "filter-cages",
    category: "Support Structures",
    tagline: "Precision-engineered support structures for optimal filter performance",
    description: "Dev Filter Technology's filter cages provide essential structural support for bag filters, ensuring consistent shape and maximum filtration surface area. Manufactured from high-quality materials with precision welding, our cages deliver long-lasting reliability.",
    image: "Metal_filter_cages_product_e9c5ac4f.png",
    features: [
      "Precision-welded construction for structural integrity",
      "Corrosion-resistant materials extend service life",
      "Smooth finish prevents filter bag abrasion",
      "Multiple wire configurations for different applications",
      "Custom designs available for specific requirements",
      "Easy handling and installation"
    ],
    technicalDetails: [
      { label: "Material", value: "Galvanized steel, Stainless steel 304/316" },
      { label: "Wire Diameter", value: "3mm to 6mm" },
      { label: "Construction", value: "Vertical wire with horizontal rings" },
      { label: "Coating Options", value: "Galvanized, Powder-coated, PTFE" },
      { label: "Ring Spacing", value: "100mm to 200mm" },
      { label: "Quality Standard", value: "Precision tolerance ±2mm" }
    ],
    applications: [
      "Dust collector systems",
      "Baghouse filter support",
      "Industrial air filtration",
      "Pulse-jet cleaning systems",
      "Reverse-air cleaning systems",
      "Shaker-type dust collectors"
    ]
  },
  {
    id: "filter-cartridges",
    name: "Filter Cartridges",
    slug: "filter-cartridges",
    category: "Cartridge Filtration",
    tagline: "Compact, high-performance pleated filtration solutions",
    description: "Our filter cartridges combine maximum filtration surface area with compact design, delivering superior performance in space-constrained applications. The pleated design provides excellent dust capture while maintaining low pressure drop.",
    image: "Pleated_filter_cartridges_product_83cc4af6.png",
    features: [
      "High surface area pleated design maximizes capacity",
      "Rigid construction maintains shape during operation",
      "Long filter life reduces operational costs",
      "Easy cartridge replacement minimizes downtime",
      "Various media options for different applications",
      "Nanofiber coating options for enhanced performance"
    ],
    technicalDetails: [
      { label: "Filtration Efficiency", value: "99.99% @ 0.5 microns" },
      { label: "Media Type", value: "Cellulose, Polyester, PTFE membrane" },
      { label: "Pleat Count", value: "150 to 300 pleats" },
      { label: "Length Options", value: "12\", 16\", 20\", 26\", 32\"" },
      { label: "Diameter", value: "12.75\" standard" },
      { label: "Max Temp", value: "180°C continuous" }
    ],
    applications: [
      "Pharmaceutical clean rooms",
      "Electronics manufacturing",
      "Powder coating operations",
      "Laser cutting and welding fumes",
      "Plasma cutting dust collection",
      "General manufacturing dust control"
    ]
  },
  {
    id: "dust-collector-filters",
    name: "Dust Collector Filters",
    slug: "dust-collector-filters",
    category: "Complete Systems",
    tagline: "Complete filtration systems for industrial dust collection",
    description: "Engineered for heavy-duty industrial environments, our dust collector filters provide comprehensive solutions for air quality management. These systems integrate advanced filtration technology with robust construction for reliable, long-term performance.",
    image: "Dust_collector_filters_system_519e483e.png",
    features: [
      "Modular design for scalable capacity",
      "Integrated pulse-jet cleaning system",
      "High-efficiency filtration with low pressure drop",
      "Automated controls for optimal performance",
      "Heavy-duty construction for industrial durability",
      "Minimal maintenance requirements"
    ],
    technicalDetails: [
      { label: "Airflow Capacity", value: "5,000 to 100,000 CFM" },
      { label: "Filter Type", value: "Bag or Cartridge options" },
      { label: "Cleaning System", value: "Pulse-jet, Reverse-air, or Shaker" },
      { label: "Control System", value: "PLC with HMI interface" },
      { label: "Construction", value: "Carbon steel or Stainless steel" },
      { label: "Compliance", value: "EPA and OSHA standards" }
    ],
    applications: [
      "Heavy manufacturing facilities",
      "Mining and mineral processing",
      "Cement production plants",
      "Metal fabrication shops",
      "Foundries and casting operations",
      "Bulk material handling"
    ]
  },
  {
    id: "pleated-bag-filters",
    name: "Pleated Bag Filters",
    slug: "pleated-bag-filters",
    category: "Hybrid Filtration",
    tagline: "Combining pleated efficiency with bag filter capacity",
    description: "Our innovative pleated bag filters merge the high surface area of pleated designs with the dust-holding capacity of bag filters. This hybrid approach delivers superior performance in applications requiring both efficiency and capacity.",
    image: "Pleated_bag_filters_product_27e9bfc9.png",
    features: [
      "Hybrid design maximizes filtration surface area",
      "Enhanced dust holding capacity extends service intervals",
      "Lower pressure drop reduces energy consumption",
      "Durable construction for extended filter life",
      "Compatible with standard bag filter housings",
      "Available with various media options"
    ],
    technicalDetails: [
      { label: "Filter Efficiency", value: "99.95% @ 1 micron" },
      { label: "Surface Area", value: "3x to 5x standard bag filters" },
      { label: "Media Options", value: "Synthetic, Natural fiber, PTFE" },
      { label: "Pleat Configuration", value: "Radial or Linear pleating" },
      { label: "Size Range", value: "6\" to 16\" diameter" },
      { label: "Max Operating Temp", value: "200°C" }
    ],
    applications: [
      "Paint spray booth filtration",
      "Pharmaceutical processing",
      "Food processing facilities",
      "Automotive manufacturing",
      "Aerospace component production",
      "High-efficiency general ventilation"
    ]
  },
  {
    id: "liquid-filters",
    name: "Liquid Filters",
    slug: "liquid-filters",
    category: "Liquid Filtration",
    tagline: "Precision filtration for industrial liquid processing",
    description: "Designed for demanding liquid filtration applications, our systems provide reliable removal of particulates and contaminants from process fluids, coolants, and industrial liquids. Engineered for consistency and long service life.",
    image: "Liquid_filters_product_93bb087e.png",
    features: [
      "High dirt holding capacity for extended service",
      "Corrosion-resistant construction materials",
      "Multiple micron ratings available",
      "Easy filter element replacement",
      "Pressure and flow monitoring capability",
      "Sanitary designs for food and pharma applications"
    ],
    technicalDetails: [
      { label: "Filtration Range", value: "0.5 to 200 microns" },
      { label: "Housing Material", value: "Stainless steel 304/316, Polypropylene" },
      { label: "Flow Rate", value: "10 to 1000 GPM" },
      { label: "Pressure Rating", value: "Up to 150 PSI" },
      { label: "Temperature Range", value: "-20°C to 120°C" },
      { label: "Connection Type", value: "Flanged, Threaded, Tri-clamp" }
    ],
    applications: [
      "Coolant and cutting fluid filtration",
      "Hydraulic oil filtration",
      "Process water treatment",
      "Chemical processing",
      "Food and beverage production",
      "Pharmaceutical manufacturing"
    ]
  },
  {
    id: "air-filters",
    name: "Air Filters",
    slug: "air-filters",
    category: "Air Filtration",
    tagline: "Industrial-grade air filtration for clean environments",
    description: "Our industrial air filters provide critical air quality control for HVAC systems and process air applications. Engineered to remove particulates, dust, and contaminants while maintaining efficient airflow and energy consumption.",
    image: "Industrial_air_filters_product_ae79bcf1.png",
    features: [
      "High dust holding capacity extends filter life",
      "Low initial pressure drop for energy efficiency",
      "Available in various MERV ratings",
      "Moisture-resistant construction",
      "Fire-retardant materials available",
      "Standard and custom sizes"
    ],
    technicalDetails: [
      { label: "MERV Ratings", value: "MERV 8 to MERV 16" },
      { label: "Media Type", value: "Synthetic, Fiberglass, Polyester" },
      { label: "Frame Material", value: "Cardboard, Metal, Plastic" },
      { label: "Standard Sizes", value: "12x24, 16x20, 20x20, 24x24 inches" },
      { label: "Thickness", value: "1\", 2\", 4\" depths" },
      { label: "Efficiency", value: "Up to 95% particle capture" }
    ],
    applications: [
      "Commercial HVAC systems",
      "Industrial ventilation",
      "Clean room pre-filtration",
      "Manufacturing facilities",
      "Institutional buildings",
      "Data center air handling"
    ]
  },
  {
    id: "hepa-filters",
    name: "HEPA Filters",
    slug: "hepa-filters",
    category: "High-Efficiency Filtration",
    tagline: "Medical-grade filtration for the most demanding applications",
    description: "Our HEPA (High-Efficiency Particulate Air) filters deliver the highest level of air purification, capturing 99.97% of particles as small as 0.3 microns. Essential for critical environments requiring the cleanest possible air.",
    image: "HEPA_filters_product_09262047.png",
    features: [
      "99.97% efficiency at 0.3 micron particle size",
      "Medical and laboratory grade filtration",
      "Certified performance to HEPA standards",
      "Gel-sealed construction prevents bypass",
      "Long service life with proper maintenance",
      "Individual filter testing and certification"
    ],
    technicalDetails: [
      { label: "Efficiency Standard", value: "99.97% @ 0.3 microns (H13)" },
      { label: "Media Type", value: "Microglass fiber" },
      { label: "Separator", value: "Aluminum or Paper" },
      { label: "Sealant", value: "Polyurethane gel" },
      { label: "Frame Options", value: "Galvanized steel, Stainless steel, Plastic" },
      { label: "Certification", value: "ISO 29463 / EN 1822" }
    ],
    applications: [
      "Hospital operating rooms and isolation wards",
      "Pharmaceutical manufacturing clean rooms",
      "Laboratory biosafety cabinets",
      "Microelectronics manufacturing",
      "Nuclear facilities",
      "Aerospace component assembly"
    ]
  },
  {
    id: "industrial-filtration-systems",
    name: "Industrial Filtration Systems",
    slug: "industrial-filtration-systems",
    category: "Complete Solutions",
    tagline: "Turnkey filtration solutions for complex industrial needs",
    description: "Complete, integrated filtration systems designed and engineered for your specific industrial application. From concept to commissioning, we provide comprehensive solutions that meet your exact air and liquid quality requirements.",
    image: "Industrial_filtration_systems_product_2b7fddb2.png",
    features: [
      "Custom-engineered for specific applications",
      "Integrated controls and monitoring systems",
      "Modular design for future expansion",
      "Complete installation and commissioning",
      "Ongoing maintenance and support programs",
      "Performance guarantees and compliance certification"
    ],
    technicalDetails: [
      { label: "Capacity Range", value: "1,000 to 500,000 CFM" },
      { label: "Control System", value: "PLC with SCADA integration" },
      { label: "Monitoring", value: "Real-time pressure, flow, and performance" },
      { label: "Construction", value: "Engineered to local codes and standards" },
      { label: "Warranty", value: "Comprehensive parts and labor coverage" },
      { label: "Service", value: "24/7 technical support available" }
    ],
    applications: [
      "Complete facility air quality management",
      "Process-specific filtration requirements",
      "Environmental compliance systems",
      "Multi-stage filtration installations",
      "Hazardous material handling",
      "Custom industrial solutions"
    ]
  }
];

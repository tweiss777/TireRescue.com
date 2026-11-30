import { Fragment } from "react";

import {
  CircleDot,
  Zap,
  Battery,
  KeyRound,
  Wrench,
  Phone,
  Clock,
  Shield,
  Settings,
  Lightbulb,
  Wind,
  Droplet
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardGroup,
} from "./ui/card";
import {
  FishingHook
} from "@/assets/svgs/FishingHook";
import { Button } from "./ui/button";
import {forwardRef} from "react";
import { phones } from "@/app/utils/phone";

const tireServices = [
  {
    icon: Phone,
    title: "Service Call",
    price: "From $29",
    description:
      "Technician dispatch to your location anywhere in NYC, Long Island, or NJ for flat tire inspection and diagnosis.",
    features: [
      "Complete tire inspection",
      "Professional diagnosis",
      "Upfront pricing",
    ],
  },
  {
    icon: Wrench,
    title: "Basic Tire Plug/Patch",
    price: "$45 - $85",
    description:
      "Repair of small puncture in the tread area when the tire meets safety standards for patching.",
    features: [
      "Industry-standard repair",
      "Safe for highway driving",
      "Quick service",
    ],
  },
  {
    icon: CircleDot,
    title: "Spare Tire Install",
    price: "$55 - $95",
    description:
      "Remove damaged wheel, mount and secure your existing spare tire, and verify safe drive-off pressure.",
    features: [
      "Professional installation",
      "Pressure check",
      "Safety verification",
    ],
  },
  {
    icon: CircleDot,
    title: "On-Site Tire Replacement",
    price: "$95 - $160 + tire",
    description:
      "Remove damaged tire and install a replacement tire you provide or that we bring, when available.",
    features: [
      "Full tire replacement",
      "Professional mounting",
      "Bring your own or we supply",
    ],
  },
  {
    icon: Shield,
    title: "Wheel & Lug Inspection",
    price: "$25 - $60",
    description:
      "Check lugs, wheel studs, and rim condition after impact or driving on a low tire.",
    features: ["Thorough inspection", "Safety assessment", "Damage detection"],
  },
  {
    icon: Clock,
    title: "After-Hours Emergency",
    price: "+$25 - $60 surcharge",
    description:
      "Night and late-evening service for urgent roadside flat tire situations.",
    features: ["24/7 availability", "Fast response", "Emergency priority"],
  },
];

const roadsideServices = [
  {
    icon: Zap,
    title: "Jump Start Service",
    price: "Starting at $75",
    description:
      "Dead battery? Our experts will jump-start your vehicle and get you moving again.",
    features: ["Professional equipment", "Safe procedures", "Fast response"],
  },
  {
    icon: Battery,
    title: "Battery Replacement",
    price: "Starting at $150 + battery",
    description:
      "Need a new battery? We carry quality batteries and can replace yours on the spot.",
    features: [
      "Quality batteries",
      "Professional installation",
      "Warranty included",
    ],
  },
  {
    icon: KeyRound,
    title: "Lockout Assistance",
    price: "Starting at $85",
    description:
      "Locked out of your car? We'll help you regain access quickly and safely.",
    features: ["No damage guarantee", "All car models", "Fast arrival"],
  },
  {
    icon: FishingHook,
    title: "Towing Service",
    price: "Starting at $100",
    description:
      "Professional towing service when your vehicle can't be repaired on-site or needs transport to a repair facility.",
    features: [
      "Safe vehicle transport",
      "Professional drivers",
      "All vehicle types",
    ],
  }
];
const sparePartsServices = [
  {
    icon: Battery,
    title: "Batteries",
    price: "Starting at $120",
    description:
        "Quality replacement batteries for all vehicle types with professional installation and warranty.",
    features: [
      "Major brand batteries",
      "Installation included",
      "Warranty coverage",
    ],
  },
  {
    icon: Lightbulb,
    title: "Headlights & Bulbs",
    price: "Starting at $25",
    description:
        "Replacement headlights, taillights, and signal bulbs for improved visibility and safety.",
    features: [
      "All bulb types",
      "Quick installation",
      "Safety inspection",
    ],
  },
  {
    icon: Wind,
    title: "Wiper Blades",
    price: "Starting at $30",
    description:
        "High-quality wiper blade replacement for clear visibility in all weather conditions.",
    features: [
      "Premium brands",
      "Perfect fit guaranteed",
      "Seasonal options",
    ],
  },
  {
    icon: Droplet,
    title: "Fluids & Filters",
    price: "Starting at $40",
    description:
        "Essential fluids and filters including oil, coolant, and air filters for optimal performance.",
    features: [
      "Quality products",
      "Multiple brands",
      "Professional advice",
    ],
  },
  {
    icon: Settings,
    title: "Fuses & Relays",
    price: "Starting at $15",
    description:
        "Electrical fuses and relays to keep your vehicle's electrical system functioning properly.",
    features: [
      "All fuse types",
      "Quick diagnosis",
      "Immediate replacement",
    ],
  },
  {
    icon: CircleDot,
    title: "Tires",
    price: "Starting at $80",
    description:
        "New and quality used tires available for immediate installation at your location.",
    features: [
      "Multiple brands",
      "All sizes available",
      "Mobile installation",
    ],
  },
];

export const Services = forwardRef((_props,ref)=> {
  return (
    <section ref={ref} id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional roadside assistance services available 24/7 across NYC,
            Long Island, and New Jersey.
          </p>
        </div>

        {/* Tire Services */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Tire Services</h2>
          <CardGroup>
            {tireServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-xl transition-shadow border-2 hover:border-primary"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                        <Icon className="h-8 w-8 text-black" />
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">
                          {service.price}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span className="text-sm text-gray-600">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </CardGroup>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Roadside Assistance
          </h2>
          <CardGroup>
            {roadsideServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="hover:shadow-xl transition-shadow border-2 hover:border-primary"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                        <Icon className="h-8 w-8 text-black" />
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-primary">
                          {service.price}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span className="text-sm text-gray-600">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </CardGroup>

          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Spare parts
            </h2>
            <CardGroup>
              {sparePartsServices.map((service, index) => {
                const Icon = service.icon;
                return (
                    <Card
                        key={index}
                        className="hover:shadow-xl transition-shadow border-2 hover:border-primary"
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                            <Icon className="h-8 w-8 text-black" />
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-primary">
                              {service.price}
                            </div>
                          </div>
                        </div>
                        <CardTitle className="text-2xl">{service.title}</CardTitle>
                        <CardDescription className="text-base">
                          {service.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                <span className="text-sm text-gray-600">
                              {feature}
                            </span>
                              </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                );
              })}
            </CardGroup>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-black text-white rounded-2xl p-8 md:p-12 inline-block">
            <h3 className="text-3xl font-bold mb-4">Need Help Right Now?</h3>
            <p className="text-xl text-gray-300 mb-6">
              Our team is standing by 24/7 to assist you
            </p>
            <div className="flex flex-col items-center gap-3">
              {phones.map((phone, i) => (
                <Fragment key={phone}>
                  {i > 0 && <span className="font-semibold">or</span>}
                  <Button
                    size="lg"
                    className="bg-primary text-black hover:bg-primary/90 text-lg px-8 py-6"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    <a href={`tel:${phone}`}>
                      Call {phone}
                    </a>
                  </Button>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
})

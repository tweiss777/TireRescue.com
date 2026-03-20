import { Shield, Clock, Award, Users, DollarSign, Wrench } from "lucide-react";
import {forwardRef} from "react";

const features = [
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "We're always ready to help, day or night, weekends and holidays.",
  },
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed and insured for your peace of mind and protection.",
  },
  {
    icon: Award,
    title: "Experienced Technicians",
    description: "Our team has years of experience in roadside assistance services.",
  },
  {
    icon: Users,
    title: "Friendly Service",
    description: "Professional, courteous, and always ready to help with a smile.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "No hidden fees. We provide upfront pricing before any service.",
  },
  {
    icon: Wrench,
    title: "Professional Equipment",
    description: "We use the latest tools and equipment for safe, efficient service.",
  },
];

export const About = forwardRef((_props,ref) => {
  return (
    <section ref={ref} id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">Tire Rescue</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            When you're stranded on the road, you need a service you can trust.
            Here's what makes us different.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Story Section */}
        <div className="bg-black text-white rounded-2xl p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-6">Our Story</h3>
            <div className="space-y-4 text-lg text-gray-300">
              <p>
                Tire Rescue was founded with a simple mission: to provide fast, reliable,
                and professional roadside assistance to drivers across the NYC metro area.
              </p>
              <p>
                We understand how stressful it can be to experience car trouble, especially
                when you're far from home or on a tight schedule. That's why we've built a
                team of experienced technicians who are available 24/7 to help you get back
                on the road quickly and safely.
              </p>
              <p>
                With thousands of satisfied customers and a commitment to excellence, we've
                become the trusted choice for roadside assistance in New York City, Long Island,
                and New Jersey. When you call Tire Rescue, you're calling a team that truly
                cares about getting you home safe.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">5000+</div>
                <div className="text-sm text-gray-400">Customers Served</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">15min</div>
                <div className="text-sm text-gray-400">Avg Response</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">4.9★</div>
                <div className="text-sm text-gray-400">Customer Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
})

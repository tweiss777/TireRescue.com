import { MapPin, CheckCircle } from "lucide-react";
import { Card } from "./ui/card";
import {forwardRef} from "react";

const serviceLocations = [
  {
    area: "Manhattan",
    coverage: "All neighborhoods",
  },
  {
    area: "Brooklyn",
    coverage: "All neighborhoods",
  },
  {
    area: "Queens",
    coverage: "All neighborhoods",
  },
  {
    area: "The Bronx",
    coverage: "All neighborhoods",
  },
  {
    area: "Staten Island",
    coverage: "All neighborhoods",
  },
  {
    area: "Long Island",
    coverage: "Nassau & Suffolk Counties",
  },
  {
    area: "New Jersey",
    coverage: "Northern NJ (Hudson, Bergen, Essex)",
  },
];

export const ServiceArea = forwardRef((_props, ref) => {
  return (
    <section ref={ref} id="area" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary">Service</span> Area
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We proudly serve the entire NYC metro area, Long Island, and Northern New Jersey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <Card className="overflow-hidden border-2">
            <div className="relative h-[500px] bg-gray-200">
              <iframe
                title="Service Area Map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30596073366!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              ></iframe>
              
              {/* Overlay notice */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-lg">
                <p className="text-sm text-gray-600 flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Note:</strong> To enable full interactive map features, add your Google Maps API key.
                    See documentation for setup instructions.
                  </span>
                </p>
              </div>
            </div>
          </Card>

          {/* Coverage List */}
          <div>
            <Card className="p-8 border-2 border-primary bg-white">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Coverage Areas
              </h3>
              
              <div className="space-y-4">
                {serviceLocations.map((location, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-lg">{location.area}</h4>
                      <p className="text-gray-600">{location.coverage}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-black text-white rounded-xl">
                <h4 className="font-bold text-xl mb-2">
                  Fast Response Times
                </h4>
                <p className="text-gray-300">
                  Average arrival time of <span className="text-primary font-bold">15-30 minutes</span> in most areas.
                  We prioritize emergency situations.
                </p>
              </div>
            </Card>

            <div className="mt-6 p-6 bg-primary text-black rounded-xl">
              <p className="text-lg">
                <strong>Don't see your area?</strong> Give us a call! We may still be able to help you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

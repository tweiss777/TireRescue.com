import { MapPin, CheckCircle } from "lucide-react";
import { Card } from "./ui/card";
import {forwardRef, useEffect } from "react";
import { setOptions, importLibrary } from '@googlemaps/js-api-loader';
const serviceLocations = [
  {
    area: "5 boroughs of NYC",
    coverage: "Manhattan, Queens, Brooklyn, The Bronx, Staten Island"
  },
  {
    area: "Long Island",
    coverage: "Nassau county & up to Huntington"
  },
];

export const ServiceArea = forwardRef((_props, ref) => {
  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  async function setupMap(){
    setOptions({
      key: googleMapsApiKey,
      v: 'weekly',
    });

    // Load the Maps library.
    const { Map } = (await importLibrary('maps'));
    // Set map options.
    const mapOptions = {
      center: { lat: 40.7128, lng: -74.0060 },
      zoom: 9,

    };

    const map = new Map(
        document.getElementById('map') as HTMLElement,
        mapOptions
    );

    map.data.loadGeoJson('/nyc-area.geojson')
    map.data.setStyle({
      strokeColor: "#FF0000",
      strokeWeight: 2,
      fillColor: "#FF0000",
      fillOpacity: 0.1,
    })

  }
  useEffect(() => {
    (async () => {
      await setupMap()
    })()
  },[])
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
              <div id={'map'} style={{ width: '100%', height: '500px' }} />
              {!googleMapsApiKey && (
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-lg">
                  <p className="text-sm text-gray-600 flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>
                      <strong>Note:</strong> To enable full interactive map features, add your Google Maps API key.
                      See documentation for setup instructions.
                    </span>
                  </p>
                </div>
              )}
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

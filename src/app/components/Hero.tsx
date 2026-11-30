import { Phone, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { phones } from '@/app/utils/phone'
import {useNavigate} from "react-router";

export function Hero() {
  const navigate = useNavigate()
  function handleScrollToService() {
    navigate('/#services')
  }
  return (
    <section className="relative bg-black text-white py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 bg-primary text-black px-4 py-2 rounded-full">
              <Clock className="h-4 w-4" />
              <span className="font-semibold">24/7 Emergency Service Available</span>
            </div>
            {phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/[\s()-]/g, '')}`}
                className="inline-flex items-center gap-2 border-2 border-primary text-primary px-4 py-2 rounded-full font-semibold hover:bg-primary hover:text-black transition-colors"
              >
                <Phone className="h-4 w-4" />
                {phone}
              </a>
            ))}
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Fast & Reliable{" "}
            <span className="text-primary">Roadside Assistance</span> in NYC
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Stranded? We're here to help! Professional tire changes, jump starts,
            battery replacement, and lockout services across NYC, Long Island, and NJ.
          </p>
          
          <div className="flex flex-col sm:flex-row sm:items-start gap-4">
            <Button
              onClick={handleScrollToService}
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black text-lg px-8 py-6"
            >
              View Services
            </Button>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">15min</div>
              <div className="text-sm text-gray-400">Average Response</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-sm text-gray-400">Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">5000+</div>
              <div className="text-sm text-gray-400">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-gray-400">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative pattern */}
      <div className="absolute bottom-0 right-0 w-1/3 h-full opacity-10">
        <div className="grid grid-cols-3 gap-4 h-full p-8">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="bg-primary rounded-full"></div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Fragment } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { phones } from "@/app/utils/phone";
import {email} from "@/app/data/email";

export function Footer() {
  return (
    <footer id="contact" className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary rounded-full p-2">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="16" cy="16" r="14" stroke="black" strokeWidth="2" />
                  <circle cx="16" cy="16" r="4" fill="black" />
                  <path
                    d="M16 2 L16 12 M16 20 L16 30 M2 16 L12 16 M20 16 L30 16"
                    stroke="black"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary">Tire Rescue</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted 24/7 roadside assistance provider across NYC, Long Island, and New Jersey.
            </p>
            <p className="text-sm text-gray-500">
              autoandtirerescue.com
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-gray-400 hover:text-primary transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#area" className="text-gray-400 hover:text-primary transition-colors">
                  Service Area
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Tire Change</li>
              <li>Jump Start</li>
              <li>Battery Replacement</li>
              <li>Lockout Assistance</li>
              <li>Minor Repairs</li>
              <li>24/7 Emergency</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  {phones.map((phone, i) => (
                    <Fragment key={phone}>
                      {i > 0 && <span className="text-sm text-gray-400">or</span>}
                      <a href={`tel:${phone}`}><div className="font-semibold">{phone}</div></a>
                    </Fragment>
                  ))}
                  <div className="text-sm text-gray-400">24/7 Emergency Line</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-400">{email}</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-400">Serving NYC, Long Island & NJ</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-400">Available 24/7</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Tire Rescue. All rights reserved.
            </p>
            {/*<div className="flex gap-6 text-sm text-gray-400">*/}
            {/*  <a href="#" className="hover:text-primary transition-colors">*/}
            {/*    Privacy Policy*/}
            {/*  </a>*/}
            {/*  <a href="#" className="hover:text-primary transition-colors">*/}
            {/*    Terms of Service*/}
            {/*  </a>*/}
            {/*  <a href="#" className="hover:text-primary transition-colors">*/}
            {/*    Cookie Policy*/}
            {/*  </a>*/}
            {/*</div>*/}
          </div>
        </div>
      </div>
    </footer>
  );
}

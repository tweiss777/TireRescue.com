import { Fragment } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { phones } from '@/app/utils/phone'

const faqs = [
  {
    question: "How long does a mobile tire repair usually take?",
    answer:
      "Most mobile flat tire repairs take about 30 to 60 minutes once our technician arrives at your location. Simple plugs or patches are quick, while full replacements or stubborn lug nuts can add a bit more time. Our goal is always to balance speed with safety and quality, ensuring you get back on the road as quickly and safely as possible.",
  },
  {
    question: "How does mobile tire repair work?",
    answer:
      "When you call Tire Rescue, we first confirm your exact location, vehicle type, and what happened to the tire. Then we give you an estimated arrival window based on traffic and distance. Once on scene, the technician performs a visual inspection of the tire, wheel, and surrounding area for safety. Next, we determine if the tire can be patched or plugged according to industry safety standards. If repairable, we remove the wheel, fix the puncture, and remount and balance the tire when possible. If the tire cannot be safely repaired, we install your spare or discuss replacement options.",
  },
  {
    question: "Why shouldn't I drive with a flat tire?",
    answer:
      "Driving on a flat or nearly flat tire can cause serious damage to your wheel, suspension, and even the body of the car. As the rim hits the pavement, it grinds away the rubber, making the tire impossible to repair and often bending or cracking the wheel. That turns a simple roadside repair into a much more expensive replacement job. A flat tire also reduces your ability to steer and brake, especially in tight traffic and on wet roads. You're more likely to lose control if another driver cuts you off or stops suddenly. Instead of trying to limp home on a flat, find a safe place to stop and call us to come to you.",
  },
  {
    question: "Can you repair every flat tire on the spot?",
    answer:
      "Not every tire can be safely repaired on-site. If the damage is in the sidewall, the hole is too large, or the tire has been driven flat for a long distance, replacement is safer. In those cases, we can mount your spare tire and help you plan for getting a new tire at a shop. Your safety is our top priority.",
  },
  {
    question: "What's the difference between tire plugging and full replacement?",
    answer:
      "Not every flat tire needs a full replacement. Many punctures in the tread can be safely repaired with a plug and patch combination, provided the hole is small and located away from the shoulder. This option is quicker and less expensive, and it can restore the tire's durability when done correctly. However, if the puncture is large, near the sidewall, or the tire has already been repaired multiple times, replacement is usually the safer choice. Our technicians will explain whether a plug is safe or a new tire is recommended.",
  },
  {
    question: "When can't a flat tire be repaired?",
    answer:
      "Some tires simply shouldn't be fixed. If the damage is in the sidewall, there's a long cut, or you drove on the flat until the sidewall is shredded, patching is unsafe. Severe impact from a pothole or curb can also harm the internal structure of the tire, even if the outside looks intact. In these cases, the technician will recommend replacement and show you the damage so you can see why. We can install your spare tire, help arrange a replacement, or guide you to a shop that fits your budget.",
  },
  {
    question: "What are the benefits of using a mobile tire service?",
    answer:
      "Using a mobile tire service saves you time, stress, and often money. There's no need to wait for a tow truck, arrange rides, or miss hours of work sitting in a waiting room. We come to wherever you are parked, from busy downtown blocks to quiet residential streets. Mobile service also feels safer, especially late at night or in unfamiliar areas. You stay with your vehicle, and the technician handles the heavy lifting, tools, and equipment.",
  },
  {
    question: "How much does mobile flat tire repair cost?",
    answer:
      "Pricing for mobile tire repair can vary based on the type of vehicle, tire size, damage, and time of day. We keep our rates transparent and always provide a final quote before any work is done. The final cost depends on the condition of the tire and wheel, and the type of equipment the technician needs to use to safely remove, repair, or replace the tire. Your technician will diagnose the situation on arrival and give you a final price to approve before any work begins.",
  },
  {
    question: "Is a plug and patch repair safe for highway driving?",
    answer:
      "When done according to industry guidelines and only on eligible tread punctures, a plug-and-patch repair can be safe for normal driving, including highway speeds. We thoroughly inspect the inside of the tire to make sure there is no hidden structural damage before completing the repair. We follow all manufacturer safety standards.",
  },
  {
    question: "Should I use a can of tire sealant instead of calling a mobile service?",
    answer:
      "Tire sealant cans can work for very small punctures and short distances, but they are not a long-term fix. They can also make a proper repair messier and may not work at all on sidewall cuts. If you are unsure, it is safer to call Tire Rescue and get a full professional inspection to ensure your safety.",
  },
  {
    question: "What if I don't have a spare tire?",
    answer:
      "Many modern cars come without a full-size spare, and some don't include any spare at all. If that's your situation, we can often repair the tire on-site if it meets safety standards, or help arrange a replacement tire. In some cases, towing to a shop may still be the best option. We'll assess your situation and provide the best solution.",
  },
  {
    question: "Can you help if my wheel lock key is missing?",
    answer:
      "If your lug nuts use wheel locks and the key is missing, removal can take longer and may require special tools. We'll let you know what's possible on-site and what the risks are. Our experienced technicians have dealt with many wheel lock situations and will work to find the best solution for your specific case.",
  },
  {
    question: "Do you only handle flats, or other roadside issues too?",
    answer:
      "While tire services are our specialty, we handle a full range of roadside assistance needs! We provide jump starts for dead batteries, battery replacements, lockout assistance if you're locked out of your car, and various minor repairs. We're your one-stop solution for roadside emergencies across NYC, Long Island, and New Jersey.",
  },
  {
    question: "What if I get a flat late at night?",
    answer:
      "Late-night flats are common in a city that never sleeps, which is why we offer 24/7 service! We're available around the clock in NYC, Long Island, and New Jersey. When you call, we'll immediately tell you if a technician is available and give you an estimated arrival time. Your emergency is our priority, no matter what time it is.",
  },
  {
    question: "Will repairing a flat tire void my tire warranty?",
    answer:
      "Most tire manufacturers allow proper plug-and-patch repairs performed by a professional without voiding the warranty. However, every warranty is different. We recommend keeping your receipt from our service and checking the warranty booklet or website for your tire brand. We follow all industry best practices to ensure your warranty remains intact.",
  },
  {
    question: "How can I reduce the chances of another flat?",
    answer:
      "Regular maintenance is key! Check tire pressure monthly, avoid deep potholes when safe, and replace worn-out tires before they're bald. Parking away from construction zones and regularly inspecting tread for embedded objects also helps. Proper tire rotation every 5,000-7,000 miles and maintaining proper alignment can significantly extend tire life and reduce flat risk.",
  },
];

export function FAQ() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get answers to common questions about our flat tire repair and roadside assistance services
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border-2 border-gray-200 rounded-lg px-6 data-[state=open]:border-primary"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-bold text-lg pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 text-center bg-black text-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-3">Still Have Questions?</h3>
            <p className="text-gray-300 mb-6">
              Our friendly team is available 24/7 to answer any questions you may have
            </p>
            <div className="flex flex-col items-center gap-3">
              {phones.map((phone, i) => (
                <Fragment key={phone}>
                  {i > 0 && <span className="font-semibold">or</span>}
                  <a
                    href={`tel:${phone.replace(/[\s()-]/g, '')}`}
                    className="inline-block bg-primary text-black px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors"
                  >
                    Call Us: { phone }
                  </a>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
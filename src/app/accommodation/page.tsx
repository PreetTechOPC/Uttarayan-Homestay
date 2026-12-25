import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description: "Explore our First and Second Floor suites, Top Floor Studio Apartment, and full 2 BHK (both floors) at Uttarayan The Homestay. Enjoy private balconies, modern comforts, and breathtaking Himalayan views.",
};
export default function Accommodation() {
  return (
    <>
      <section className="relative bg-surface py-[120px] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 space-y-6 z-10 reveal">
            <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.2em]">Sanctuary</span>
            <h1 className="font-display-lg text-display-lg text-tertiary">Wake Up to Chaukhamba Peaks</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Every window in our homestay is a frame for the majesty of the Himalayas. Experience the ethereal light of dawn touching the peaks of Chaukhamba from the comfort of your sanctuary.</p>
          </div>
          <div className="md:col-span-7 relative reveal" style={{transitionDelay: "200ms"}}>
            <div className="aspect-[4/3] overflow-hidden soft-elevation relative">
              <img className="w-full h-full object-cover brightness-[0.9] saturate-110 sepia-[0.1]" src="/photos/IMG_5089.jpg" alt="Himalayan view from a bedroom window at Uttarayan The Homestay" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-surface-container-highest opacity-50 -z-10"></div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-[100px]">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-20 reveal">
            <h2 className="font-headline-lg text-headline-lg text-tertiary mb-4">Our Private Suites</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto mb-6">Choose from independent suites, a cozy solo studio, or book both floors together for complete family privacy.</p>
            <div className="w-20 h-px bg-outline mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-[60px] mb-[100px] items-center">
            <div className="md:col-span-7 order-2 md:order-1 reveal">
              <div className="grid grid-cols-2 gap-4">
                <img className="col-span-2 w-full aspect-[16/10] object-cover soft-elevation" src="/photos/IMG_5085.jpg" alt="First Floor Suite Bedroom" />
                <img className="w-full aspect-[4/3] object-cover soft-elevation" src="/photos/IMG_5105.jpg" alt="First Floor Suite Kitchenette" />
                <img className="w-full aspect-[4/3] object-cover soft-elevation" src="/photos/IMG_5083.jpg" alt="First Floor Suite Balcony" />
              </div>
            </div>
            <div className="md:col-span-5 order-1 md:order-2 space-y-6 reveal" style={{transitionDelay: "100ms"}}>
              <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.2em] block">First Floor · Valley &amp; Sunrise</span>
              <h3 className="font-headline-md text-headline-md text-primary !mt-2">First Floor Suite</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Located on our lower level, this suite offers an expansive view of the valley below and a stunning sunrise behind Phalsima Temple perched atop the hill—a breathtaking backdrop for your morning breakfast.</p>
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">balcony</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Private Sunrise Balcony</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">kitchen</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Kitchenette</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">bed</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Premium Bedding</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">bathroom</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Modern Washroom</span>
                </div>
              </div>
              <div className="mt-8">
                <a href="https://wa.me/917891109555?text=Hi!%20I%27d%20like%20to%20enquire%20about%20the%20First%20Floor%20Suite." target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-3 rounded-DEFAULT font-label-md text-label-md tracking-widest uppercase hover:bg-[#128C7E] transition-all inline-flex items-center gap-2 shadow-lg">
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  Book Now
                </a>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-[60px] mb-[100px] pt-[100px] border-t border-outline-variant/40 items-center">
            <div className="md:col-span-5 space-y-6 reveal">
              <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.2em] block">Second Floor · Chaukhamba Views</span>
              <h3 className="font-headline-md text-headline-md text-primary !mt-2">Second Floor Suite</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Our premium offering, situated at the highest point of the property. Vaulted ceilings and expansive glass panels frame an unobstructed 180-degree view of the Chaukhamba Peaks.</p>
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">balcony</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Private Sunrise Balcony</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">kitchen</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Kitchenette</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">bed</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Premium Bedding</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">bathroom</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Modern Washroom</span>
                </div>
              </div>
              <div className="mt-8">
                <a href="https://wa.me/917891109555?text=Hi!%20I%27d%20like%20to%20enquire%20about%20the%20Second%20Floor%20Suite." target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-3 rounded-DEFAULT font-label-md text-label-md tracking-widest uppercase hover:bg-[#128C7E] transition-all inline-flex items-center gap-2 shadow-lg">
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  Book Now
                </a>
              </div>
            </div>
            <div className="md:col-span-7 reveal" style={{transitionDelay: "100ms"}}>
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <img className="col-span-2 w-full aspect-[16/10] object-cover soft-elevation" src="/photos/IMG_5091.jpg" alt="Second Floor Suite Bedroom" />
                  <img className="w-full aspect-[4/3] object-cover soft-elevation" src="/photos/IMG_5104.jpg" alt="Second Floor Suite Hall and Dining" />
                  <img className="w-full aspect-[4/3] object-cover soft-elevation" src="/photos/IMG_5108.jpg" alt="Second Floor Suite Kitchen and Balcony Access" />
                </div>
                <div className="absolute top-8 -right-8 w-1/2 h-2/3 border border-outline -z-10"></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-[60px] mb-[100px] pt-[100px] border-t border-outline-variant/40 items-center">
            <div className="md:col-span-7 order-2 md:order-1 reveal">
              <div className="w-full h-[460px] bg-surface-container flex items-center justify-center border border-outline-variant/30 soft-elevation">
                <span className="text-on-surface-variant font-label-md uppercase tracking-widest">(Image to be added)</span>
              </div>
            </div>
            <div className="md:col-span-5 order-1 md:order-2 space-y-6 reveal" style={{transitionDelay: "100ms"}}>
              <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.2em] block">Top Floor · Ideal for Solo Travellers</span>
              <h3 className="font-headline-md text-headline-md text-primary !mt-2">Top Floor Studio Apartment</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">A cozy one-room studio with a private kitchen, attached washroom, and a personal balcony for the perfect sunset view—ideal for solo travellers.</p>
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">balcony</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Personal Sunset Balcony</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">kitchen</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Kitchen</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">bed</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">One Private Room</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">bathroom</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Attached Washroom</span>
                </div>
              </div>
              <div className="mt-8">
                <a href="https://wa.me/917891109555?text=Hi!%20I%27d%20like%20to%20enquire%20about%20the%20Top%20Floor%20Studio%20Apartment." target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-3 rounded-DEFAULT font-label-md text-label-md tracking-widest uppercase hover:bg-[#128C7E] transition-all inline-flex items-center gap-2 shadow-lg">
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  Book Now
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-[60px] pt-[100px] border-t border-outline-variant/40 items-center">
            <div className="md:col-span-5 space-y-6 reveal">
              <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.2em] block">Entire Property · Ideal for Two Families</span>
              <h3 className="font-headline-md text-headline-md text-primary !mt-2">2 BHK (Both Floors)</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Spanning both floors with 2 bedrooms, 2 halls, 2 kitchens, and 2 washrooms, privacy is kept completely intact—ideal for two families travelling together.</p>
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">bed</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">2 Bedrooms &amp; 2 Halls</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">kitchen</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">2 Kitchens</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">bathroom</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">2 Washrooms</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">groups</span>
                  <span className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Complete Privacy for Two Families</span>
                </div>
              </div>
              <div className="mt-8">
                <a href="https://wa.me/917891109555?text=Hi!%20I%27d%20like%20to%20enquire%20about%20the%202%20BHK%20(Both%20Floors)." target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-8 py-3 rounded-DEFAULT font-label-md text-label-md tracking-widest uppercase hover:bg-[#128C7E] transition-all inline-flex items-center gap-2 shadow-lg">
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  Book Now
                </a>
              </div>
            </div>
            <div className="md:col-span-7 reveal" style={{transitionDelay: "100ms"}}>
              <div className="relative">
                <div className="w-full h-[460px] bg-surface-container flex items-center justify-center border border-outline-variant/30 soft-elevation">
                  <span className="text-on-surface-variant font-label-md uppercase tracking-widest">(Image to be added)</span>
                </div>
                <div className="absolute top-8 -right-8 w-1/2 h-2/3 border border-outline -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[100px] bg-surface">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-16 reveal">
            <h2 className="font-headline-lg text-headline-lg text-tertiary mb-4">Space & Amenities</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">Both suites feature identical premium amenities and layouts, offering independent living for couples, solo travelers, or groups booking both floors together.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-surface-container-low p-8 rounded-lg soft-elevation reveal border border-outline-variant/30">
              <span className="material-symbols-outlined text-4xl text-primary mb-6" style={{fontVariationSettings: '"wght" 200'}}>kitchen</span>
              <h3 className="font-title-lg text-title-lg text-tertiary mb-4">The Living Space & Kitchenette</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                Each floor features a cozy, open-concept living room designed for relaxation. Integrated seamlessly within the living area is a practical, fully equipped kitchenette featuring:
              </p>
              <ul className="list-disc pl-5 font-body-md text-body-md text-on-surface-variant space-y-2">
                <li>Induction cooktop and essential utensils included (basic charges apply).</li>
                <li>Everything you need to comfortably brew your morning tea or coffee and prepare light meals.</li>
              </ul>
            </div>
            
            <div className="bg-surface-container-low p-8 rounded-lg soft-elevation reveal border border-outline-variant/30" style={{transitionDelay: "100ms"}}>
              <span className="material-symbols-outlined text-4xl text-primary mb-6" style={{fontVariationSettings: '"wght" 200'}}>bed</span>
              <h3 className="font-title-lg text-title-lg text-tertiary mb-4">The Bedroom & Modern Comforts</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-label-md text-label-md text-primary uppercase mb-1">Premium Sleep</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">A top-tier, high-quality mattress paired with plush bedding to guarantee deep, restorative sleep.</p>
                </div>
                <div>
                  <h4 className="font-label-md text-label-md text-primary uppercase mb-1">Conveniences</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">Ample wardrobe/cupboard storage for your luggage and a clothes iron to keep your travel wardrobe fresh.</p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-8 rounded-lg soft-elevation reveal border border-outline-variant/30" style={{transitionDelay: "200ms"}}>
              <span className="material-symbols-outlined text-4xl text-primary mb-6" style={{fontVariationSettings: '"wght" 200'}}>shower</span>
              <h3 className="font-title-lg text-title-lg text-tertiary mb-4">The Washroom</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                A clean, contemporary bathroom featuring a 24/7 hot and cold shower facility to refresh you at any hour.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-tertiary text-surface-bright py-[80px]">
        <div className="max-w-2xl mx-auto px-margin-mobile md:px-margin-desktop text-center reveal">
          <span className="material-symbols-outlined text-4xl mb-4" style={{fontVariationSettings: "'FILL' 1"}}>leak_remove</span>
          <h2 className="font-headline-lg text-headline-lg mb-4">Winter Comforts</h2>
          <p className="font-body-lg text-body-lg opacity-90 mb-8">To keep you perfectly cozy during Almora&apos;s crisp winter months, we also offer a room blower for the winter months at a small extra fee.</p>
          <div className="flex justify-center gap-6">
            <span className="bg-secondary/10 text-secondary-fixed-dim px-4 py-2 border border-secondary/30 font-label-md text-label-md rounded-full">Heaters Available (Nominal Charge)</span>
          </div>
        </div>
      </section>

      <section className="bg-surface py-[100px]">
        <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter border-t border-outline-variant pt-12">
            <div className="reveal">
              <h3 className="font-headline-md text-headline-md text-tertiary mb-8">House Rules</h3>
              <div className="space-y-6">
                <div className="flex justify-between border-b border-surface-container-highest pb-4">
                  <span className="font-label-md text-label-md text-on-surface-variant">CHECK-IN</span>
                  <span className="font-body-md text-body-md text-tertiary">12:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-surface-container-highest pb-4">
                  <span className="font-label-md text-label-md text-on-surface-variant">CHECK-OUT</span>
                  <span className="font-body-md text-body-md text-tertiary">10:00 AM</span>
                </div>
                <div className="flex justify-between border-b border-surface-container-highest pb-4">
                  <span className="font-label-md text-label-md text-on-surface-variant">SMOKING</span>
                  <span className="font-body-md text-body-md text-tertiary">Designated outdoor areas only</span>
                </div>
                <div className="flex justify-between border-b border-surface-container-highest pb-4">
                  <span className="font-label-md text-label-md text-on-surface-variant">PETS</span>
                  <span className="font-body-md text-body-md text-tertiary">Kindly inquire beforehand</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container p-10 flex flex-col justify-center reveal" style={{transitionDelay: "200ms"}}>
              <h4 className="font-label-md text-label-md text-primary mb-4 uppercase tracking-[0.2em]">Guest Requirements</h4>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">To ensure a safe and serene experience for everyone, we require a valid Government ID for all guests at the time of check-in. As we are in an ecologically sensitive zone, we encourage our guests to minimize plastic use during their stay.</p>
              <Link href="/policy" className="text-tertiary font-label-md text-label-md underline underline-offset-8 decoration-outline hover:text-primary transition-colors inline-block">View Full Cancellation Policy</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

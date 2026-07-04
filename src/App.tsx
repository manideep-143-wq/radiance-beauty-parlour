import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, Sparkles, Phone, MessageCircle, MapPin, Clock, Award, ShieldCheck,
  Users, Calendar, Heart, Scissors, Crown, Flower2, 
  X, Menu, Moon, Sun 
} from 'lucide-react';

interface Service {
  id: number;
  name: string;
  price: string;
  duration: string;
  description: string;
  icon: React.ReactNode;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

const services: Service[] = [
  { id: 1, name: "Eyebrows & Upper Lip", price: "₹40+", duration: "15 mins", description: "Clean everyday grooming with gentle finishing", icon: <Star className="w-8 h-8" /> },
  { id: 2, name: "Hair Cut & Styling", price: "₹250+", duration: "45 mins", description: "Fresh cuts, blow dry and occasion-ready styling", icon: <Scissors className="w-8 h-8" /> },
  { id: 3, name: "Cleanup", price: "₹399+", duration: "35 mins", description: "Quick glow care for students, working women and events", icon: <Sparkles className="w-8 h-8" /> },
  { id: 4, name: "Facial Treatments", price: "₹499+", duration: "60 mins", description: "Regular to premium facials chosen for your skin type", icon: <Heart className="w-8 h-8" /> },
  { id: 5, name: "Hair Spa & Treatment", price: "₹699+", duration: "90 mins", description: "Smooth, nourished hair care with salon-grade products", icon: <Flower2 className="w-8 h-8" /> },
  { id: 6, name: "Manicure & Pedicure", price: "₹499+", duration: "75 mins", description: "Relaxing nail and foot care for a polished finish", icon: <Award className="w-8 h-8" /> },
  { id: 7, name: "Party Makeup", price: "₹1499+", duration: "1.5 hrs", description: "Elegant makeup for birthdays, functions and photos", icon: <Star className="w-8 h-8" /> },
  { id: 8, name: "Hair Smoothening", price: "₹2999+", duration: "3 hrs", description: "Premium frizz control and silky finish consultation", icon: <Flower2 className="w-8 h-8" /> },
  { id: 9, name: "Bridal Makeup", price: "₹6999+", duration: "3 hrs", description: "Complete bridal look with makeup, hair and draping options", icon: <Crown className="w-8 h-8" /> },
];

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Bride",
    text: "My bridal makeup was absolutely stunning! The team made me feel like a princess. Highly recommend for all special occasions.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    name: "Anika Patel",
    role: "Regular Client",
    text: "The facials here are magical. My skin has never looked better. The staff is professional, friendly and the ambience is pure luxury.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 3,
    name: "Meera Kapoor",
    role: "Wedding Guest",
    text: "Transformed my hair for my sister's wedding. The styling lasted all night. Best beauty experience in Borabanda by far!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/22.jpg"
  },
  {
    id: 4,
    name: "Sneha Reddy",
    role: "Client",
    text: "Amazing mehendi and party makeup. The artists are so talented. I keep coming back for all my beauty needs.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/91.jpg"
  }
];

const galleryItems: GalleryItem[] = [
  { id: 1, title: "Bridal Glow", category: "Bridal", image: "/gallery/bridal1.jpg" },
  { id: 2, title: "Luxury Interior", category: "Salon", image: "/gallery/interior.jpg" },
  { id: 3, title: "Signature Facial", category: "Skincare", image: "/gallery/facial.jpg" },
  { id: 4, title: "Glam Party Look", category: "Makeup", image: "/gallery/party.jpg" },
  { id: 5, title: "Voluminous Curls", category: "Hair", image: "/gallery/hair.jpg" },
  { id: 6, title: "Elegant Bridal", category: "Bridal", image: "/gallery/bridal1.jpg" },
];

const offers = [
  { title: "Family Friendly Glow", desc: "Threading, cleanup and basic facial combos starting from ₹699", code: "FAMILY" },
  { title: "Premium Bridal Plan", desc: "Bridal makeup, hair styling and saree draping packages from ₹6,999", code: "BRIDAL" },
  { title: "Monthly Self Care", desc: "Hair spa, facial or pedicure memberships from ₹999 per visit", code: "GLOW" },
];

const BUSINESS_EMAIL = "radianceparlourladies@gmail.com";
const WHATSAPP_NUMBER = "919959993960";
const DISPLAY_PHONE = "+91 99599 93960";
const BUSINESS_ADDRESS = "Radiance Beauty Parlour, GHMC - CIRCLE-14, opposite Community Hall, near Mary mahanthy school, Rama Rao Nagar, Borabanda, Hyderabad, Telangana 500018";
const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS_ADDRESS)}&output=embed`;

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);

  // Sparkle positions for hero
  const sparkles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 65 + 15,
    delay: Math.random() * 3,
    size: Math.random() * 14 + 8
  }));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition - bodyRect - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.mobile || !formData.service || !formData.date) {
      alert("Please fill all required fields");
      return;
    }
    
    if (formData.mobile.length !== 10 || isNaN(Number(formData.mobile))) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    setIsSubmitted(true);

    const message = [
      "Hello Radiance Beauty Parlour. I would like to book an appointment.",
      "",
      `Name: ${formData.name}`,
      `Mobile: ${formData.mobile}`,
      formData.email ? `Email: ${formData.email}` : "",
      `Service: ${formData.service}`,
      `Preferred date: ${formData.date}`,
      `Preferred time: ${formData.time || "Anytime"}`,
      formData.notes ? `Notes: ${formData.notes}` : ""
    ].filter(Boolean).join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    
    setTimeout(() => {
      setShowToast(true);
      setIsSubmitted(false);
      setFormData({
        name: '', mobile: '', email: '', service: '', date: '', time: '', notes: ''
      });
      
      setTimeout(() => setShowToast(false), 3000);
    }, 1200);
  };

  const openWhatsApp = () => {
    const message = "Hello Radiance Beauty Parlour. I would like to book an appointment.";
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`min-h-screen bg-[#fff7f9] text-[#3A2A2F] overflow-x-hidden ${isDark ? 'dark bg-[#1a1214] text-[#f5e6eb]' : ''}`}>
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#2a1f22]/95 backdrop-blur-lg border-b border-pink-200 dark:border-pink-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img src="/logo.png" alt="Radiance Beauty Parlour" className="h-14 w-auto drop-shadow-lg" />
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-pink-400 to-yellow-400 rounded-full flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-white" />
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl tracking-tighter font-medium text-pink-600 dark:text-pink-400">RADIANCE</div>
                <div className="text-[10px] text-pink-400 -mt-1 tracking-[3px]">BEAUTY PARLOUR</div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-10 text-sm font-medium">
              <button onClick={() => scrollToSection('about')} className="hover:text-pink-600 transition-colors">About</button>
              <button onClick={() => scrollToSection('services')} className="hover:text-pink-600 transition-colors">Services</button>
              <button onClick={() => scrollToSection('why')} className="hover:text-pink-600 transition-colors">Why Us</button>
              <button onClick={() => scrollToSection('gallery')} className="hover:text-pink-600 transition-colors">Gallery</button>
              <button onClick={() => scrollToSection('offers')} className="hover:text-pink-600 transition-colors">Offers</button>
              <button onClick={() => scrollToSection('book')} className="hover:text-pink-600 transition-colors">Book Now</button>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsDark(!isDark)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-pink-100 dark:hover:bg-pink-950 transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button 
                onClick={openWhatsApp}
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-2.5 rounded-2xl text-sm font-semibold transition-all active:scale-[0.985]"
              >
                <MessageCircle className="w-4 h-4" />
                WHATSAPP
              </button>

              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className="md:hidden w-11 h-11 flex items-center justify-center"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-[#2a1f22] border-t border-pink-200 px-6 py-8 flex flex-col gap-6 text-lg"
            >
              {['about', 'services', 'why', 'gallery', 'offers', 'book'].map((section) => (
                <button 
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="text-left py-2 border-b border-pink-100 dark:border-pink-800 last:border-none capitalize"
                >
                  {section === 'why' ? 'Why Choose Us' : section}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-[#2c1a20]">
        <div className="absolute inset-0 bg-[radial-gradient(#ff69b430_1px,transparent_1px)] bg-[length:4px_4px]"></div>
        
        {/* Sparkles */}
        {sparkles.map(s => (
          <motion.div
            key={s.id}
            className="absolute text-yellow-300 pointer-events-none"
            style={{ 
              left: `${s.left}%`, 
              top: `${s.top}%`,
              fontSize: `${s.size}px`
            }}
            animate={{ 
              y: [0, -35, 0],
              opacity: [0.3, 0.9, 0.3],
              scale: [0.6, 1.1, 0.6]
            }}
            transition={{ 
              duration: 3.5, 
              repeat: Infinity, 
              delay: s.delay 
            }}
          >
            ✨
          </motion.div>
        ))}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,214,224,0.30),transparent_28%),radial-gradient(circle_at_80%_28%,rgba(212,175,140,0.30),transparent_26%),linear-gradient(to_bottom,rgba(28,12,17,0.50),rgba(44,26,32,0.28),rgba(28,12,17,0.78))] z-10"></div>
        
        <img 
          src="/hero.jpg" 
          alt="Radiance Beauty Parlour" 
          className="absolute inset-0 w-full h-full object-cover opacity-75" 
        />

        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-1.5 rounded-3xl text-white text-sm tracking-widest mb-8 border border-white/30">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              BORABANDA'S MOST LOVED SALON
            </div>

            <h1 className="text-6xl md:text-7xl font-serif leading-none text-white tracking-tighter mb-6">
              WHERE BEAUTY<br />MEETS <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-yellow-200 to-pink-300">CONFIDENCE</span>
            </h1>
            
            <p className="max-w-lg mx-auto text-xl md:text-2xl text-white/90 font-light tracking-wide mb-12">
              Enhancing your natural beauty with professional care, premium products &amp; expert stylists.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button 
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => scrollToSection('book')}
                className="group relative flex items-center gap-3 bg-white text-[#3A2A2F] px-10 py-4 rounded-2xl font-semibold text-lg shadow-xl shadow-pink-500/30 hover:shadow-2xl transition-all"
              >
                BOOK APPOINTMENT
                <Calendar className="w-5 h-5 group-active:rotate-12 transition" />
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.985 }}
                onClick={openWhatsApp}
                className="flex items-center gap-3 border-2 border-white text-white px-8 py-4 rounded-2xl font-medium hover:bg-white/10 transition-all"
              >
                WHATSAPP NOW
              </motion.button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 hidden md:flex flex-col items-center z-20">
          <div className="text-white/60 text-xs tracking-[3px] mb-3">SCROLL TO EXPLORE</div>
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="w-px h-12 bg-gradient-to-b from-transparent via-white/60 to-transparent"
          />
        </div>

        <div className="absolute bottom-0 right-8 hidden xl:block">
          <img src="/logo.png" alt="" className="h-36 opacity-10" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-white dark:bg-[#1f171a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-7">
              <div className="uppercase text-pink-500 text-sm tracking-[2px] mb-3 font-medium">EST. 2016 • BORABANDA, HYDERABAD</div>
              <h2 className="text-6xl font-serif tracking-tighter leading-none mb-8">Crafting Timeless<br />Beauty Since 2016</h2>
              
              <div className="prose text-lg text-[#4a3a40] dark:text-[#d8c5cc] max-w-[46ch]">
                At Radiance Beauty Parlour, we believe every woman deserves to feel radiant. 
                Our team of highly trained professionals uses only the finest international products in a hygienic, luxurious environment.
              </div>

              <div className="mt-12 grid grid-cols-2 gap-6">
                {[
                  { icon: <Users className="w-9 h-9 text-pink-500" />, label: "Happy Clients", value: "2400+" },
                  { icon: <Award className="w-9 h-9 text-pink-500" />, label: "Expert Stylists", value: "14" },
                  { icon: <Clock className="w-9 h-9 text-pink-500" />, label: "Years of Excellence", value: "9" },
                  { icon: <Star className="w-9 h-9 text-pink-500" />, label: "5-Star Reviews", value: "487" },
                ].map((stat, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#fff7f9] dark:bg-[#2a1f22] p-8 rounded-3xl border border-pink-100 dark:border-pink-900"
                  >
                    <div className="mb-6">{stat.icon}</div>
                    <div className="text-5xl font-semibold text-pink-600 dark:text-pink-400 font-mono">{stat.value}</div>
                    <div className="text-sm tracking-wider text-pink-400 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 relative">
              <div className="aspect-square bg-[#f8e4eb] dark:bg-[#2c2125] rounded-[4rem] overflow-hidden shadow-2xl relative">
                <img 
                  src="/gallery/interior.jpg" 
                  alt="Radiance Salon Interior" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-10">
                  <div>
                    <div className="uppercase text-xs text-pink-300 tracking-widest">OUR PROMISE</div>
                    <div className="text-white text-4xl font-light leading-none mt-3">HYGIENE.<br />LUXURY.<br />RESULTS.</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-[#2a1f22] p-8 rounded-3xl shadow-xl border border-pink-100 max-w-[220px]">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="bg-pink-100 dark:bg-pink-900 text-pink-500 w-14 h-14 rounded-2xl flex items-center justify-center">
                      <Heart className="w-7 h-7" />
                    </div>
                  </div>
                  <div className="text-sm leading-tight">
                    We only use <span className="font-semibold">cruelty-free, paraben-free</span> and dermatologically tested products.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-[#fff7f9] dark:bg-[#21181c]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline px-5 py-2 bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-400 text-sm rounded-3xl mb-4">OUR SIGNATURE SERVICES</div>
            <h2 className="text-6xl font-serif tracking-[-2px]">Beauty Redefined</h2>
            <p className="mt-4 max-w-md text-lg text-[#664a54]">Handpicked premium treatments tailored to your beauty goals</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.04, 0.6) }}
                whileHover={{ y: -12, transition: { duration: 0.3 } }}
                className="group bg-white dark:bg-[#2c2125] rounded-3xl overflow-hidden border border-transparent hover:border-pink-200 dark:hover:border-pink-800 shadow-xl flex flex-col"
              >
                <div className="h-2 bg-gradient-to-r from-pink-400 to-yellow-400"></div>
                
                <div className="p-9 flex-1 flex flex-col">
                  <div className="text-pink-500 mb-6 transition-transform group-hover:scale-110 inline-block w-fit">
                    {service.icon}
                  </div>
                  
                  <div className="flex justify-between items-baseline mb-3">
                    <h3 className="text-3xl font-medium tracking-tight">{service.name}</h3>
                    <div className="font-mono text-2xl text-pink-500 font-semibold">{service.price}</div>
                  </div>
                  
                  <div className="text-pink-400 text-sm mb-6 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" /> {service.duration}
                  </div>
                  
                  <p className="text-[#664a54] dark:text-[#d1b9c1] flex-1">{service.description}</p>
                  
                  <button 
                    onClick={() => {
                      setFormData(prev => ({ ...prev, service: service.name }));
                      scrollToSection('book');
                    }}
                    className="mt-8 text-sm border border-pink-300 dark:border-pink-700 hover:bg-pink-50 dark:hover:bg-pink-950 py-4 rounded-2xl font-medium tracking-wider transition-all active:bg-pink-100"
                  >
                    BOOK THIS SERVICE
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why" className="py-24 bg-white dark:bg-[#1f171a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-pink-500 text-sm font-medium">TRUSTED BY BRIDES &amp; BEAUTY ENTHUSIASTS ALIKE</div>
            <h2 className="text-6xl font-serif mt-3 tracking-tight">Why Radiance?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Certified Experts", desc: "All our beauticians are professionally trained and certified by top academies in India and abroad." },
              { title: "Premium International Products", desc: "We use only the best: L'Oreal, Schwarzkopf, MAC, Lakmé, and other luxury imported products." },
              { title: "State-of-the-art Equipment", desc: "Modern high-frequency machines, LED therapy, professional steamers and sterilizers." },
              { title: "Impeccable Hygiene", desc: "Every tool is sterilized. Single-use applicators. Highest standards of sanitation and cleanliness." },
              { title: "Personalized Consultations", desc: "Every client receives a detailed skin and hair analysis before service." },
              { title: "Affordable Luxury", desc: "World class beauty services without the hefty price tag. Transparent pricing." }
            ].map((item, index) => (
              <div key={index} className="bg-[#fff7f9] dark:bg-[#2a1f22] rounded-3xl p-10 group">
                <div className="h-px w-12 bg-pink-400 mb-8 group-hover:w-20 transition-all"></div>
                <h4 className="font-medium text-3xl mb-5 tracking-tight">{item.title}</h4>
                <p className="text-[#664a54] dark:text-[#d1b9c1] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFERS */}
      <section id="offers" className="py-24 bg-gradient-to-b from-pink-50 to-white dark:from-[#2a1f22] dark:to-[#1f171a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="uppercase tracking-widest text-xs text-rose-500">LIMITED TIME</div>
              <h2 className="font-serif text-6xl tracking-tighter">Special Offers &amp; Memberships</h2>
            </div>
            <div className="hidden md:block text-pink-400">Seasonal prices for every budget</div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {offers.map((offer, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="bg-white dark:bg-[#2c2125] rounded-3xl p-10 border border-dashed border-pink-300 dark:border-pink-700 flex flex-col"
              >
                <div className="text-xs uppercase bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400 tracking-widest px-4 py-1 inline-block rounded mb-6 w-fit">SPECIAL</div>
                
                <div className="font-serif text-4xl leading-none mb-6 tracking-tight">{offer.title}</div>
                <div className="text-xl text-[#664a54] dark:text-[#d1b9c1] flex-1">{offer.desc}</div>
                
                <div className="mt-auto pt-8 border-t border-pink-200 dark:border-pink-800">
                  <div className="font-mono text-sm text-pink-500">USE CODE</div>
                  <div className="font-semibold text-4xl text-pink-600 tracking-widest mt-1 font-serif">{offer.code}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-24 bg-white dark:bg-[#1f171a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-rose-500 text-sm tracking-[1.5px]">TRANSFORMATIONS</div>
            <h2 className="text-6xl font-serif tracking-tight mt-2">Our Masterpieces</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryItems.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.015 }}
                onClick={() => setSelectedGalleryItem(item)}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl cursor-pointer shadow-xl"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-all group-hover:scale-110 duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/70"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="uppercase text-xs tracking-widest opacity-75">{item.category}</div>
                  <div className="text-3xl font-light tracking-tight mt-1">{item.title}</div>
                </div>
                
                <div className="absolute top-6 right-6 px-5 py-2 bg-white/90 text-[#3A2A2F] text-xs font-medium rounded-3xl flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all">
                  <Sparkles className="w-3 h-3" /> VIEW
                </div>
              </motion.div>
            ))}
          </div>
          
          <p className="text-center text-xs text-pink-400 mt-10">CLICK ANY IMAGE TO ENLARGE • ALL PHOTOS SHOT IN-HOUSE</p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#2c1a20] text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="flex justify-center mb-6">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
          </div>
          
          <div className="min-h-[180px] relative">
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentTestimonial}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                className="text-center px-4"
              >
                <p className="text-3xl leading-tight font-light tracking-tight max-w-2xl mx-auto">
                  “{testimonials[currentTestimonial].text}”
                </p>
                <div className="flex justify-center gap-4 mt-12">
                  <img 
                    src={testimonials[currentTestimonial].image} 
                    alt={testimonials[currentTestimonial].name}
                    className="w-12 h-12 rounded-2xl object-cover ring-4 ring-white/30" 
                  />
                  <div className="text-left">
                    <div className="font-medium">{testimonials[currentTestimonial].name}</div>
                    <div className="text-pink-400 text-sm">{testimonials[currentTestimonial].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex gap-3 justify-center mt-16">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentTestimonial(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${currentTestimonial === idx ? 'bg-white scale-125' : 'bg-white/30'}`}
            />
          ))}
        </div>
      </section>

      {/* BOOKING */}
      <section id="book" className="py-24 bg-[#fff7f9] dark:bg-[#21181c]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl flex items-center justify-center mb-8 shadow-inner">
              <Calendar className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-6xl font-serif tracking-tight mb-4">Reserve Your Glow</h2>
            <p className="text-lg text-[#664a54] dark:text-[#d1b9c1]">Book your appointment in seconds. Our team will confirm within minutes.</p>
          </div>

          <motion.form 
            onSubmit={handleBookingSubmit}
            className="bg-white dark:bg-[#2c2125] p-10 md:p-14 rounded-3xl shadow-2xl"
            initial={{ opacity: 0.6 }}
            whileInView={{ opacity: 1 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs tracking-widest text-pink-500 mb-2">YOUR NAME</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-pink-200 dark:border-pink-800 focus:border-pink-400 bg-transparent rounded-2xl px-7 py-4 outline-none text-lg placeholder:text-pink-300"
                  placeholder="Aarohi Mehra"
                />
              </div>
              
              <div>
                <label className="block text-xs tracking-widest text-pink-500 mb-2">MOBILE NUMBER</label>
                <input 
                  type="tel" 
                  name="mobile" 
                  value={formData.mobile}
                  onChange={handleInputChange}
                  required
                  maxLength={10}
                  className="w-full border border-pink-200 dark:border-pink-800 focus:border-pink-400 bg-transparent rounded-2xl px-7 py-4 outline-none text-lg placeholder:text-pink-300"
                  placeholder="Enter 10-digit number"
                />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs tracking-widest text-pink-500 mb-2">EMAIL ADDRESS</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full border border-pink-200 dark:border-pink-800 focus:border-pink-400 bg-transparent rounded-2xl px-7 py-4 outline-none text-lg placeholder:text-pink-300"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-pink-500 mb-2">SELECT SERVICE</label>
                <select 
                  name="service" 
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-pink-200 dark:border-pink-800 focus:border-pink-400 bg-transparent rounded-2xl px-7 py-[18px] outline-none text-lg"
                >
                  <option value="">Choose a service</option>
                  {services.map(s => (
                    <option key={s.id} value={s.name}>{s.name} — {s.price}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs tracking-widest text-pink-500 mb-2">PREFERRED DATE</label>
                <input 
                  type="date" 
                  name="date" 
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full border border-pink-200 dark:border-pink-800 focus:border-pink-400 bg-transparent rounded-2xl px-7 py-4 outline-none text-lg"
                />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-pink-500 mb-2">PREFERRED TIME</label>
                <select 
                  name="time" 
                  value={formData.time}
                  onChange={handleInputChange}
                  className="w-full border border-pink-200 dark:border-pink-800 focus:border-pink-400 bg-transparent rounded-2xl px-7 py-[18px] outline-none text-lg"
                >
                  <option value="">Anytime</option>
                  <option value="09:30">09:30 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="13:30">01:30 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:30">04:30 PM</option>
                  <option value="18:00">06:00 PM</option>
                </select>
              </div>
            </div>

            <div className="mt-8">
              <label className="block text-xs tracking-widest text-pink-500 mb-2">ANY SPECIAL REQUESTS?</label>
              <textarea 
                name="notes" 
                value={formData.notes}
                onChange={handleInputChange}
                rows={3}
                className="w-full border border-pink-200 dark:border-pink-800 focus:border-pink-400 bg-transparent rounded-3xl px-7 py-5 outline-none resize-y text-base"
                placeholder="Allergic to certain fragrances, prefer a particular stylist..."
              ></textarea>
            </div>

            <button 
              type="submit"
              className="mt-10 w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 py-6 text-white text-xl font-medium rounded-3xl transition-all active:scale-[0.985] flex items-center justify-center gap-3 shadow-lg shadow-pink-500/40"
            >
              CONFIRM MY APPOINTMENT 
              <Sparkles className="w-6 h-6" />
            </button>
            
            <div className="text-center text-pink-400 text-xs mt-8">📲 You will receive instant confirmation on WhatsApp</div>
          </motion.form>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#2c1a20] py-20 text-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-y-16">
          <div className="md:col-span-5">
            <div className="sticky top-28">
              <div className="text-pink-400 text-sm">GET IN TOUCH</div>
              <h2 className="text-white text-6xl font-light tracking-tighter leading-none mt-4">Visit us in<br />Borabanda</h2>
              
              <div className="mt-14 space-y-8 text-lg">
                <div className="flex items-start gap-6">
                  <div className="mt-1">
                    <Phone className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-pink-300 transition">{DISPLAY_PHONE}</a><br />
                    <a href={`mailto:${BUSINESS_EMAIL}`} className="hover:text-pink-300 transition text-sm">{BUSINESS_EMAIL}</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="mt-1">
                    <ShieldCheck className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    Booking details go directly to WhatsApp.<br />
                    <span className="text-sm text-pink-500">No customer data is stored on this website.</span>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="mt-1">
                    <MessageCircle className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    <a href="#" onClick={openWhatsApp} className="hover:text-pink-300 transition">Chat on WhatsApp</a>
                    <div className="text-xs text-pink-500 mt-px">Instant replies • 9am–8pm</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="mt-1">
                    <MapPin className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    Radiance Beauty Parlour,<br />
                    GHMC - CIRCLE-14, opposite Community Hall,<br />
                    near Mary mahanthy school, Rama Rao Nagar,<br />
                    Borabanda, Hyderabad, Telangana 500018
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="mt-1">
                    <Clock className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    Mon–Sat: 9:00 AM – 8:00 PM<br />
                    Sunday: 10:00 AM – 6:00 PM
                  </div>
                </div>
              </div>

              <div className="mt-16 flex gap-5">
                <a href="#" className="w-11 h-11 border border-white/30 hover:border-white rounded-2xl flex items-center justify-center transition">📸</a>
                <a href="#" className="w-11 h-11 border border-white/30 hover:border-white rounded-2xl flex items-center justify-center transition">▶️</a>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="bg-[#3a272d] rounded-3xl p-2 shadow-inner">
              <div className="bg-[#1f1519] aspect-video rounded-3xl relative overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-8 w-16 h-16 rounded-full border border-white/30 flex items-center justify-center">
                    📍
                  </div>
                  <div className="text-2xl">Radiance Beauty Parlour</div>
                  <div className="text-pink-400 text-sm mt-2">BORABANDA, HYDERABAD</div>
                </div>
                
                <iframe 
                  src={MAP_EMBED_URL} 
                  className="absolute inset-0 w-full h-full rounded-3xl"
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-6 text-sm mt-8 text-pink-400">
              <a href="#" className="hover:text-white transition">INSTAGRAM</a>
              <a href="#" className="hover:text-white transition">FACEBOOK</a>
              <a href="#" className="hover:text-white transition">YOUTUBE</a>
              <a href="#" className="hover:text-white transition">PINTEREST</a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white/70 py-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-12 gap-y-16">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 text-white">
              <img src="/logo.png" alt="Logo" className="h-9" />
              <span className="font-serif text-4xl tracking-tighter">RADIANCE</span>
            </div>
            <div className="mt-4 text-sm max-w-[290px]">Premium beauty experience in the heart of Borabanda, Hyderabad since 2016. Your confidence is our passion.</div>
            
            <div className="mt-8 text-sm">
              <a href={`mailto:${BUSINESS_EMAIL}`} className="hover:text-white transition">{BUSINESS_EMAIL}</a>
            </div>
          </div>

          <div className="md:col-span-3 text-sm">
            <div className="font-medium text-white mb-6">QUICK LINKS</div>
            <div className="space-y-4">
              <div onClick={() => scrollToSection('services')} className="cursor-pointer hover:text-white">Our Services</div>
              <div onClick={() => scrollToSection('gallery')} className="cursor-pointer hover:text-white">Gallery</div>
              <div onClick={() => scrollToSection('offers')} className="cursor-pointer hover:text-white">Current Offers</div>
              <div onClick={() => scrollToSection('book')} className="cursor-pointer hover:text-white">Book Appointment</div>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="text-xs uppercase tracking-widest mb-4 text-white/40">NEWSLETTER</div>
            <div className="text-white text-2xl max-w-xs leading-tight">Stay updated with the latest beauty trends and exclusive offers</div>
            
            <div className="mt-8 flex">
              <input type="text" placeholder="your@email.com" className="bg-white/10 placeholder:text-white/30 text-sm border-none flex-1 px-7 py-4 rounded-l-3xl outline-none" />
              <button className="bg-white text-black px-10 rounded-r-3xl text-sm font-medium">JOIN</button>
            </div>
            
            <div className="text-[10px] mt-6 opacity-40">We respect your inbox. Unsubscribe anytime.</div>
          </div>
        </div>

        <div className="text-center text-[10px] mt-24 opacity-30">© {new Date().getFullYear()} RADIANCE BEAUTY PARLOUR • ALL RIGHTS RESERVED • MADE WITH ✨ IN INDIA</div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <motion.button
        onClick={openWhatsApp}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-5 rounded-3xl shadow-2xl hidden md:flex items-center gap-3 hover:shadow-[#25D366]/40 text-sm font-medium pr-7"
      >
        <div className="bg-white/20 p-2 rounded-2xl">
          <MessageCircle className="w-6 h-6" />
        </div>
        <div>Chat with us</div>
      </motion.button>

      {/* GALLERY LIGHTBOX */}
      <AnimatePresence>
        {selectedGalleryItem && (
          <div 
            className="fixed inset-0 bg-black/95 z-[999] flex items-center justify-center p-6"
            onClick={() => setSelectedGalleryItem(null)}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedGalleryItem(null)}
                className="absolute -top-5 -right-5 bg-white text-black rounded-full p-4 shadow-xl z-10"
              >
                <X className="w-6 h-6" />
              </button>
              
              <img 
                src={selectedGalleryItem.image} 
                alt={selectedGalleryItem.title} 
                className="rounded-3xl shadow-2xl max-h-[82vh] w-full object-contain" 
              />
              
              <div className="bg-black/70 text-white px-8 py-5 mt-4 rounded-3xl flex justify-between items-center">
                <div>
                  <div className="text-pink-400 text-xs tracking-widest">{selectedGalleryItem.category.toUpperCase()}</div>
                  <div className="text-3xl">{selectedGalleryItem.title}</div>
                </div>
                <div className="text-right text-xs leading-tight opacity-60">
                  Radiance Beauty Parlour<br />
                  Professional Photography
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUCCESS TOAST */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-emerald-700 text-white text-sm px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 z-[9999]"
          >
            <div className="bg-emerald-600 rounded-xl p-2">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              Appointment confirmed!<br />
              <span className="opacity-75">Our team will message you shortly on WhatsApp</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;

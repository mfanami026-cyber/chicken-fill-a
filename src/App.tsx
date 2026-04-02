/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  X, 
  MapPin, 
  ChevronRight, 
  Star, 
  Flame, 
  Leaf, 
  Zap,
  Instagram,
  Twitter,
  Facebook,
  Plus,
  Minus,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  calories: number;
}

interface CartItem extends Product {
  quantity: number;
}

// --- Mock Data ---
const BEST_SELLERS: Product[] = [
  {
    id: 'og-sandwich',
    name: 'The OG Sandwich',
    price: 12.99,
    description: '24hr brined thigh, secret dust, pickles, brioche.',
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=800',
    calories: 680
  },
  {
    id: 'spicy-tenders',
    name: 'Spicy Tenders',
    price: 10.99,
    description: '3pc jumbo tenders, Nashville heat, ranch dip.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800',
    calories: 540
  },
  {
    id: 'truffle-fries',
    name: 'Truffle Fries',
    price: 6.99,
    description: 'Hand-cut, truffle oil, parmesan, chives.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800',
    calories: 420
  }
];

// --- Components ---

const Navbar = ({ onCartOpen, cartCount }: { onCartOpen: () => void, cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-brand-orange p-1.5 rounded-lg">
            <Flame className="text-white w-6 h-6" />
          </div>
          <span className={`text-2xl font-black tracking-tighter ${isScrolled ? 'text-brand-charcoal' : 'text-white md:text-brand-charcoal'}`}>
            CHICK-A
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-bold text-sm uppercase tracking-wider">
          <a href="#menu" className="hover:text-brand-orange transition-colors">Menu</a>
          <a href="#locations" className="hover:text-brand-orange transition-colors">Locations</a>
          <a href="#about" className="hover:text-brand-orange transition-colors">About</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onCartOpen}
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ShoppingBag className="w-6 h-6 text-brand-charcoal" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
          <button className="hidden sm:block bg-brand-orange text-white px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-brand-orange/30">
            ORDER NOW
          </button>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <MenuIcon className="w-6 h-6 text-brand-charcoal" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-black tracking-tighter text-brand-charcoal">CHICK-A</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-8 h-8 text-brand-charcoal" />
              </button>
            </div>
            <div className="flex flex-col gap-8 text-3xl font-black text-brand-charcoal">
              <a href="#menu" onClick={() => setIsMobileMenuOpen(false)}>MENU</a>
              <a href="#locations" onClick={() => setIsMobileMenuOpen(false)}>LOCATIONS</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>ABOUT</a>
            </div>
            <div className="mt-auto">
              <button className="w-full bg-brand-orange text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-brand-orange/30">
                ORDER NOW
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CartSlideOver = ({ isOpen, onClose, items, onUpdateQuantity, onRemove }: { 
  isOpen: boolean, 
  onClose: () => void, 
  items: CartItem[],
  onUpdateQuantity: (id: string, delta: number) => void,
  onRemove: (id: string) => void
}) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[70] backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[80] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-2xl font-black text-brand-charcoal">YOUR CART</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="bg-gray-100 p-6 rounded-full">
                    <ShoppingBag className="w-12 h-12 text-gray-400" />
                  </div>
                  <p className="text-gray-500 font-medium">Your cart is empty.<br/>Time to fix that.</p>
                  <button 
                    onClick={onClose}
                    className="text-brand-orange font-bold hover:underline"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-2xl"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-bold text-brand-charcoal">{item.name}</h3>
                          <button 
                            onClick={() => onRemove(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm text-gray-500">${item.price}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 border rounded-lg hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 border rounded-lg hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t bg-gray-50 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-medium">Subtotal</span>
                  <span className="text-xl font-black text-brand-charcoal">${subtotal.toFixed(2)}</span>
                </div>
                <button className="w-full bg-brand-orange text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-brand-orange/30 hover:scale-[1.02] active:scale-[0.98] transition-all">
                  CHECKOUT NOW
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-brand-charcoal selection:bg-brand-orange selection:text-white">
      <Navbar onCartOpen={() => setIsCartOpen(true)} cartCount={cart.reduce((s, i) => s + i.quantity, 0)} />
      <CartSlideOver 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1626082866744-32fe3e0850ff?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Chicken"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/80 via-brand-charcoal/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-brand-orange/20 border border-brand-orange/30 px-4 py-1.5 rounded-full mb-6">
              <Flame className="w-4 h-4 text-brand-orange" />
              <span className="text-brand-orange font-black text-xs uppercase tracking-widest">Now Open in Soho</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-6">
              THE CRUNCH <br/>
              <span className="text-brand-orange">YOU'VE BEEN</span> <br/>
              CRAVING.
            </h1>
            <p className="text-xl text-gray-200 mb-10 font-medium max-w-lg">
              24-hour brined, double-dredged, and dusted with our secret spice blend. This isn't just chicken, it's a lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-orange text-white px-10 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-brand-orange/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2">
                ORDER DELIVERY <ChevronRight className="w-5 h-5" />
              </button>
              <button className="bg-white/10 backdrop-blur-md border-2 border-white/20 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                FIND A CHICK-A <MapPin className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Social Proof Strip */}
      <div className="bg-brand-charcoal py-8 overflow-hidden border-y border-white/10">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 px-6">
              <span className="text-white/40 font-black text-2xl tracking-tighter flex items-center gap-3">
                <Star className="text-brand-orange fill-brand-orange w-6 h-6" />
                OVER 1 MILLION WINGS SERVED
              </span>
              <span className="text-white/40 font-black text-2xl tracking-tighter flex items-center gap-3">
                <Flame className="text-brand-orange w-6 h-6" />
                AS SEEN ON TIKTOK
              </span>
              <span className="text-white/40 font-black text-2xl tracking-tighter flex items-center gap-3">
                <Zap className="text-brand-orange w-6 h-6" />
                BEST NEW BITE 2024
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Best Sellers Grid */}
      <section id="menu" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-5xl font-black tracking-tighter mb-4">THE BEST SELLERS</h2>
              <p className="text-gray-500 font-medium text-lg">Crave-worthy classics that made us famous.</p>
            </div>
            <button className="text-brand-orange font-black text-lg flex items-center gap-2 group">
              VIEW FULL MENU <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BEST_SELLERS.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-[2.5rem] p-4 shadow-xl shadow-gray-200/50 group"
              >
                <div className="relative aspect-square overflow-hidden rounded-[2rem] mb-6">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-sm">
                    {product.calories} kcal
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-black tracking-tight">{product.name}</h3>
                    <span className="text-brand-orange font-black text-xl">${product.price}</span>
                  </div>
                  <p className="text-gray-500 mb-8 font-medium leading-relaxed">
                    {product.description}
                  </p>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-brand-charcoal text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-brand-orange transition-colors"
                  >
                    <Plus className="w-5 h-5" /> ADD TO CART
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Chick-a Secret (USP) */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">THE CHICK-A SECRET</h2>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto font-medium">
              We don't do shortcuts. We do flavor. Here's why our chicken hits different.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-brand-orange/10 rounded-3xl flex items-center justify-center mx-auto rotate-3">
                <Zap className="w-10 h-10 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-black tracking-tight">24HR BRINE</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                Every piece is submerged in our signature herb-infused brine for a full day. Juicy to the bone, guaranteed.
              </p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-brand-orange/10 rounded-3xl flex items-center justify-center mx-auto -rotate-3">
                <Leaf className="w-10 h-10 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-black tracking-tight">LOCAL FARMS</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                100% natural, hormone-free chicken sourced from family-run farms. Quality you can actually taste.
              </p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-brand-orange/10 rounded-3xl flex items-center justify-center mx-auto rotate-6">
                <Flame className="w-10 h-10 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-black tracking-tight">SECRET DUST</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                Finished with our 12-spice proprietary dust. It's that "what is that?" flavor you can't get enough of.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Capture */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto bg-brand-orange rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl shadow-brand-orange/30">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-black/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">
              JOIN THE CLUCK. <br/>
              GET A FREE SIDE.
            </h2>
            <p className="text-white/90 text-lg md:text-xl font-bold mb-10">
              Sign up for our newsletter and we'll drop a voucher for free Truffle Fries in your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 bg-white px-8 py-5 rounded-2xl font-bold text-brand-charcoal outline-none focus:ring-4 ring-white/30 transition-all"
              />
              <button className="bg-brand-charcoal text-white px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 active:scale-95 transition-all">
                CLAIM MY FRIES
              </button>
            </form>
            <p className="mt-6 text-white/60 text-sm font-medium">
              By signing up, you agree to receive marketing emails. No spam, just chicken.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-charcoal text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="bg-brand-orange p-1.5 rounded-lg">
                  <Flame className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-black tracking-tighter">CHICK-A</span>
              </div>
              <p className="text-gray-400 font-medium leading-relaxed">
                Elevating the fast-casual experience with premium ingredients and bold flavors.
              </p>
            </div>
            
            <div>
              <h4 className="font-black text-lg mb-8 uppercase tracking-widest">Quick Links</h4>
              <ul className="space-y-4 text-gray-400 font-bold">
                <li><a href="#menu" className="hover:text-brand-orange transition-colors">Menu</a></li>
                <li><a href="#locations" className="hover:text-brand-orange transition-colors">Locations</a></li>
                <li><a href="#about" className="hover:text-brand-orange transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-brand-orange transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black text-lg mb-8 uppercase tracking-widest">Support</h4>
              <ul className="space-y-4 text-gray-400 font-bold">
                <li><a href="#" className="hover:text-brand-orange transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-brand-orange transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-orange transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black text-lg mb-8 uppercase tracking-widest">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-orange transition-all group">
                  <Instagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-orange transition-all group">
                  <Twitter className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
                <a href="#" className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-orange transition-all group">
                  <Facebook className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 font-bold text-sm">
            <p>© 2024 CHICK-A FOOD GROUP. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <span>MADE WITH 🔥 IN LONDON</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Global CSS for Marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}

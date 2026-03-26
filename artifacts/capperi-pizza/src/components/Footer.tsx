export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white/80 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="Logo" 
                className="w-8 h-8 object-contain brightness-0 invert" 
              />
              <span className="font-serif text-2xl font-bold text-white">Capperi Pizza</span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-sm">
              Premium, fresh, and hot pizzas delivered right to your door in Faisalabad. Taste the difference quality makes.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4 font-serif">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li>
                <a 
                  href="https://wa.me/923066785555?text=Hi%2C%20I%20want%20to%20order%20from%20Capperi%20Pizza" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                >
                  Order on WhatsApp
                </a>
              </li>
              <li><a href="tel:+923066785555" className="hover:text-primary transition-colors">Call Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4 font-serif">Contact Info</h4>
            <ul className="space-y-3 text-white/60">
              <li>5 G Main Boulevard, W Canal Rd</li>
              <li>Faisalabad, Pakistan</li>
              <li>
                <a href="tel:+923066785555" className="text-white hover:text-primary transition-colors font-medium">
                  0306 6785555
                </a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-white/10 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center text-sm text-white/40">
          <p>© {currentYear} Capperi Pizza. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Designed for quality taste.</p>
        </div>
      </div>
    </footer>
  );
}

import { MapPin, Clock, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function Location() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Find Us</h2>
              <div className="w-20 h-1 bg-primary rounded-full mb-6" />
              <p className="text-lg text-muted-foreground">
                Drop by for takeout or let us deliver to you. We're centrally located in Faisalabad.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Address</h3>
                  <p className="text-muted-foreground text-lg mt-1">5 G Main Boulevard, W Canal Rd,<br/>Faisalabad, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Opening Hours</h3>
                  <p className="text-muted-foreground text-lg mt-1">Open Daily<br/><span className="font-semibold text-foreground">11:00 AM – 3:00 AM</span></p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Contact</h3>
                  <p className="text-muted-foreground text-lg mt-1">
                    <a href="tel:+923066785555" className="hover:text-primary transition-colors">0306 6785555</a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.4!2d73.1234!3d31.4504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI3JzAxLjQiTiA3M8KwMDcnMjQuMiJF!5e0!3m2!1sen!2spk!4v1234567890" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Capperi Pizza Location"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

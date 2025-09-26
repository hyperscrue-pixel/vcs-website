import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Sparkles, Phone, Mail, Home, Building2, Images, Quote } from "lucide-react";

export default function CleaningServicesWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold text-green-700 flex items-center gap-2">
            <Sparkles className="w-6 h-6" /> Veera Cleaning Services Uganda (VCS)
          </h1>
          <nav className="hidden md:flex gap-6 text-gray-600 font-medium">
            <a href="#services" className="hover:text-green-700">Services</a>
            <a href="#about" className="hover:text-green-700">About</a>
            <a href="#gallery" className="hover:text-green-700">Gallery</a>
            <a href="#testimonials" className="hover:text-green-700">Testimonials</a>
            <a href="#contact" className="hover:text-green-700">Contact</a>
            <a href="#booking" className="hover:text-green-700">Book Now</a>
          </nav>
          <Button className="bg-green-700 hover:bg-green-800 text-white">Get a Quote</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-green-700 text-white py-20 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581579185169-7e0224f79f9c?auto=format&fit=crop&w=1350&q=80')" }}>
        <div className="bg-black bg-opacity-50 absolute inset-0"></div>
        <div className="relative max-w-6xl mx-auto text-center px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Veera Cleaning Services Uganda
          </motion.h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Based in Mbarara, we deliver professional, reliable, and eco-friendly cleaning services for your home and business.
          </p>
          <Button className="bg-white text-green-700 hover:bg-gray-100 text-lg px-6 py-3">
            Book Now
          </Button>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-10 text-green-700">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Residential Cleaning", desc: "Deep cleaning and regular maintenance to keep your home spotless.", icon: Home },
              { title: "Office & Commercial Cleaning", desc: "Professional cleaning for offices, hotels, and institutions in Mbarara and beyond.", icon: Building2 },
              { title: "Move-in/Move-out", desc: "Thorough cleaning for relocations so your space is fresh and ready.", icon: Sparkles }
            ].map((service, i) => (
              <Card key={i} className="rounded-2xl shadow-md hover:shadow-lg transition">
                <CardContent className="p-6">
                  <service.icon className="w-12 h-12 text-green-700 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
                  <p className="text-gray-600">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6 text-green-700">Why Choose VCS?</h3>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Veera Cleaning Services Uganda (VCS) is trusted across Mbarara for delivering consistent, top-quality cleaning. We use eco-friendly products, trained staff, and tailored packages to meet your unique needs. Whether it’s your home or business, we make your space shine.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-10 text-green-700 flex justify-center items-center gap-2">
            <Images className="w-8 h-8" /> Our Work Gallery
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1583947582886-f9a88f6f0d30?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1600180758895-67d4f1a2c777?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1603077071991-cc73e5c9cf16?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1585421514534-efb74c2b69ba?auto=format&fit=crop&w=600&q=80"
            ].map((img, i) => (
              <div key={i} className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition">
                <img src={img} alt={`Cleaning work ${i+1}`} className="w-full h-60 object-cover hover:scale-105 transition-transform" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-10 text-green-700 flex justify-center items-center gap-2">
            <Quote className="w-8 h-8" /> What Our Clients Say
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Grace K.", feedback: "VCS transformed my home! The team was professional, on time, and left everything sparkling clean." },
              { name: "John M.", feedback: "We use VCS for our office in Mbarara. They are reliable, thorough, and always exceed expectations." },
              { name: "Sarah T.", feedback: "Moving was stressful, but their move-out cleaning gave me peace of mind. Highly recommend!" }
            ].map((testimonial, i) => (
              <Card key={i} className="rounded-2xl shadow-md hover:shadow-lg transition bg-green-50">
                <CardContent className="p-6">
                  <p className="italic text-gray-700 mb-4">“{testimonial.feedback}”</p>
                  <h4 className="text-lg font-semibold text-green-700">- {testimonial.name}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" className="py-20 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6 text-green-700">Book a Cleaning Service</h3>
          <p className="text-gray-700 mb-10">Fill out the form below and we’ll get back to you with a confirmation.</p>
          <form action="https://formspree.io/f/yourformid" method="POST" className="grid gap-6 text-left bg-white p-8 rounded-2xl shadow-md">
            <div>
              <label className="block mb-2 font-medium">Full Name</label>
              <Input name="name" placeholder="Enter your name" required />
            </div>
            <div>
              <label className="block mb-2 font-medium">Email</label>
              <Input type="email" name="email" placeholder="Enter your email" required />
            </div>
            <div>
              <label className="block mb-2 font-medium">Phone Number</label>
              <Input type="tel" name="phone" placeholder="Enter your phone number" required />
            </div>
            <div>
              <label className="block mb-2 font-medium">Service Required</label>
              <Input name="service" placeholder="E.g. Residential Cleaning, Office Cleaning" required />
            </div>
            <div>
              <label className="block mb-2 font-medium">Additional Details</label>
              <Textarea name="message" placeholder="Tell us more about your cleaning needs..." />
            </div>
            <Button type="submit" className="bg-green-700 hover:bg-green-800 text-white text-lg">Submit Booking</Button>
          </form>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-green-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6 text-green-700">Get in Touch</h3>
          <p className="text-gray-700 mb-10">Contact us today for a free consultation and quote.</p>
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            <Card className="p-6 w-full md:w-1/3 text-center shadow-md rounded-2xl">
              <Phone className="w-8 h-8 text-green-700 mx-auto mb-3" />
              <p className="font-semibold">+256 (700) 123-456</p>
            </Card>
            <Card className="p-6 w-full md:w-1/3 text-center shadow-md rounded-2xl">
              <Mail className="w-8 h-8 text-green-700 mx-auto mb-3" />
              <p className="font-semibold">veeracleaningservicesug@gmail.com</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Veera Cleaning Services Uganda (VCS) - Mbarara. All rights reserved.</p>
      </footer>
    </div>
  );
}
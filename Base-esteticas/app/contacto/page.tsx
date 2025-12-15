'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Input from '@/components/Input';
import Button from '@/components/Button';

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    servicio: '',
    mensaje: '',
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica de envío del formulario
    console.log('Form submitted:', formData);
    alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
  };
  
  return (
    <>
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="section-padding bg-soft-beige">
          <div className="container-custom text-center">
            <p className="eyebrow mb-4">CONTACTO</p>
            <h1 className="font-heading text-charcoal mb-6">Agenda Tu Consulta</h1>
            <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
              Estamos aquí para responder tus preguntas y ayudarte a comenzar tu viaje hacia la mejor versión de ti.
            </p>
          </div>
        </section>
        
        {/* Contact Form & Info */}
        <section className="section-padding bg-off-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Form */}
              <div>
                <h2 className="font-heading text-3xl mb-8">Envíanos un Mensaje</h2>
                <form onSubmit={handleSubmit}>
                  <Input
                    type="text"
                    name="nombre"
                    label="Nombre Completo"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    type="email"
                    name="email"
                    label="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    type="tel"
                    name="telefono"
                    label="Teléfono"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                  />
                  
                  <div className="mb-6">
                    <label htmlFor="servicio" className="block text-xs uppercase tracking-extra-wide text-charcoal/60 mb-2">
                      Servicio de Interés <span className="text-accent-primary">*</span>
                    </label>
                    <select
                      id="servicio"
                      name="servicio"
                      value={formData.servicio}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-charcoal/20 py-3 px-0 text-charcoal focus:outline-none focus:border-accent-primary transition-colors duration-300"
                    >
                      <option value="">Selecciona un servicio</option>
                      <option value="injectables">Injectables</option>
                      <option value="faciales">Tratamientos Faciales</option>
                      <option value="corporal">Escultura Corporal</option>
                      <option value="wellness">Wellness</option>
                      <option value="laser">Tratamientos Láser</option>
                      <option value="skincare">Cuidado de la Piel</option>
                      <option value="consulta">Consulta General</option>
                    </select>
                  </div>
                  
                  <Input
                    type="textarea"
                    name="mensaje"
                    label="Mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    rows={5}
                  />
                  
                  <Button type="submit" variant="primary" size="lg" className="w-full md:w-auto">
                    Enviar Mensaje
                  </Button>
                </form>
              </div>
              
              {/* Info */}
              <div>
                <h2 className="font-heading text-3xl mb-8">Información de Contacto</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="eyebrow mb-3">UBICACIÓN</h3>
                    <p className="text-charcoal/70">
                      Calle Principal 123<br />
                      Ciudad, Estado 12345<br />
                      Estados Unidos
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="eyebrow mb-3">TELÉFONO</h3>
                    <p className="text-charcoal/70">
                      <a href="tel:+11234567890" className="hover:text-accent-primary transition-colors">
                        (123) 456-7890
                      </a>
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="eyebrow mb-3">EMAIL</h3>
                    <p className="text-charcoal/70">
                      <a href="mailto:info@estetica.com" className="hover:text-accent-primary transition-colors">
                        info@estetica.com
                      </a>
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="eyebrow mb-3">HORARIO</h3>
                    <p className="text-charcoal/70">
                      Lunes - Viernes: 9:00 AM - 6:00 PM<br />
                      Sábado: 10:00 AM - 4:00 PM<br />
                      Domingo: Cerrado
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="eyebrow mb-3">SÍGUENOS</h3>
                    <div className="flex gap-4">
                      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-charcoal hover:text-accent-primary transition-colors">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/><path d="M12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                      </a>
                      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-charcoal hover:text-accent-primary transition-colors">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                      </a>
                    </div>
                  </div>
                </div>
                
                {/* Map Placeholder */}
                <div className="mt-12 aspect-video bg-sand rounded-sm flex items-center justify-center">
                  <p className="text-charcoal/40 text-sm">Mapa de Google aquí</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}




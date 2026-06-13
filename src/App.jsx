import React, { useState } from 'react';
import { Code, Building, ArrowRight, Server, CheckCircle, MapPin, MessageSquare, ArrowLeftRight, ChevronRight, Search, Smartphone, Calendar, ShieldCheck } from 'lucide-react';

export default function App() {
  // Estados: 'landing' | 'tech' | 'realestate'
  const [view, setView] = useState('landing');

  // Estado para el formulario de Property Hunter
  const [hunterForm, setHunterForm] = useState({ nombre: '', tipo: 'Departamento', presupuesto: '', ubicacion: '', detalles: '' });

  // Lógica para WhatsApp (Hunter Inmobiliario)
  const handleHunterSubmit = (e) => {
    e.preventDefault();
    const mensaje = `Hola Josue. Soy ${hunterForm.nombre}, vengo de tu web y necesito tu servicio de Property Hunter.%0A%0A*Busco:* un ${hunterForm.tipo}%0A*Ubicación ideal:* ${hunterForm.ubicacion}%0A*Presupuesto aprox:* ${hunterForm.presupuesto}%0A*Detalles clave:* ${hunterForm.detalles}%0A%0A¿Podemos conversar para que me ayudes a encontrarlo?`;
    window.open(`https://wa.me/51910601104?text=${mensaje}`, '_blank');
  };

  // Lógica para WhatsApp (Auditoría Tech)
  const handleTechContact = () => {
    const mensaje = `Hola Josue. Vengo de tu web. Me interesa agendar una Auditoría Técnica para el desarrollo de un Sistema / ERP. ¿Qué disponibilidad tienes esta semana?`;
    window.open(`https://wa.me/51910601104?text=${mensaje}`, '_blank');
  };

  // Lógica para Google Calendar (Citas Inmobiliarias)
  const handleCalendarClick = () => {
    window.open("https://calendar.app.google/jZXwaw8yvjWKxUSH8", '_blank');
  };

  // Datos simulados para propiedades
  const properties = [
    {
      id: 1,
      title: "Departamento Dúplex en Miraflores",
      type: "Venta",
      price: "$250,000",
      details: "3 Hab • 2 Baños • 120m²",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Local Comercial San Isidro",
      type: "Alquiler",
      price: "$2,500/mes",
      details: "1er Piso • Puerta a Calle • 80m²",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Casa de Campo en Cieneguilla",
      type: "Venta",
      price: "$450,000",
      details: "4 Hab • Piscina • 1000m²",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  // COMPONENTE FOOTER UNIVERSAL
  const UniversalFooter = ({ mode }) => {
    const isDark = mode === 'tech';
    return (
      <footer className={`py-12 border-t ${isDark ? 'bg-slate-950 border-slate-900 text-slate-500' : 'bg-stone-100 border-stone-200 text-stone-500'}`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className={`font-bold text-xl tracking-tight mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              JOSUE<span className={isDark ? 'text-blue-500' : 'text-stone-400 font-light'}>ZAMORA</span>.
            </div>
            <p className="text-sm">Consultoría Tecnológica & Gestión Inmobiliaria Premium.</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://linkedin.com/in/josue-zamora-lapa-649677255" target="_blank" rel="noreferrer" className={`p-3 rounded-full transition-colors flex items-center justify-center ${isDark ? 'bg-slate-900 hover:bg-blue-600 hover:text-white' : 'bg-white hover:bg-slate-900 hover:text-white shadow-sm'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect width="4" height="12" x="2" y="9"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-8 text-center text-xs opacity-70">
          © {new Date().getFullYear()} Josue Zamora Lapa. Diseñado y desarrollado con código propio.
        </div>
      </footer>
    );
  };

  // BOTÓN FLOTANTE
  const FloatingSwitcher = ({ current }) => (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-10 duration-700">
      <button
        onClick={() => setView(current === 'tech' ? 'realestate' : 'tech')}
        className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xl px-6 py-3 rounded-full font-medium text-slate-800 flex items-center gap-3 hover:bg-slate-50 transition-all hover:scale-105 active:scale-95"
      >
        <ArrowLeftRight size={18} className="text-blue-600" />
        Cambiar a {current === 'tech' ? 'Gestión Inmobiliaria' : 'Software & ERP'}
      </button>
    </div>
  );

  // ==========================================
  // VISTA 1: SPLIT SCREEN (LANDING PRINCIPAL)
  // ==========================================
  if (view === 'landing') {
    return (
      <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden font-sans">

        {/* Lado Tech (Oscuro) */}
        <div
          onClick={() => setView('tech')}
          className="group relative flex-1 bg-slate-900 text-white flex flex-col justify-center items-center p-8 cursor-pointer hover:flex-[1.15] transition-all duration-700 ease-in-out border-b md:border-b-0 md:border-r border-slate-800"
        >
          <div className="absolute inset-0 bg-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="relative z-10 text-center transform group-hover:scale-105 transition-transform duration-500">
            <div className="w-20 h-20 bg-slate-800/80 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-900/20 group-hover:bg-blue-600 transition-colors duration-500">
              <Code size={40} className="text-blue-400 group-hover:text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">Software & ERP</h2>
            <p className="text-slate-400 max-w-sm mx-auto mb-8">Consultoría tecnológica, desarrollo a medida y sistemas para escalar tu empresa.</p>
            <span className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:text-blue-300">
              Ingresar al portal <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </span>
          </div>
        </div>

        {/* Lado Inmobiliario (Claro) */}
        <div
          onClick={() => setView('realestate')}
          className="group relative flex-1 bg-slate-50 text-slate-900 flex flex-col justify-center items-center p-8 cursor-pointer hover:flex-[1.15] transition-all duration-700 ease-in-out"
        >
          <div className="absolute inset-0 bg-stone-200/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="relative z-10 text-center transform group-hover:scale-105 transition-transform duration-500">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-stone-200/50 group-hover:bg-slate-900 transition-colors duration-500 border border-slate-100">
              <Building size={40} className="text-slate-700 group-hover:text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">Consultoría Inmobiliaria</h2>
            <p className="text-slate-500 max-w-sm mx-auto mb-8">Catálogo premium, Property Hunter y cierre de transacciones de alto valor para inversores.</p>
            <span className="inline-flex items-center gap-2 text-slate-900 font-semibold">
              Ver propiedades <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </span>
          </div>
        </div>

        {/* Nombre en la parte superior para no estorbar los clics */}
        <div className="absolute top-12 left-1/2 transform -translate-x-1/2 z-20 hidden md:flex flex-col items-center pointer-events-none">
          <div className="bg-white px-8 py-3 rounded-full shadow-2xl font-black text-xl tracking-widest text-slate-900 border border-slate-100">
            JOSUE<span className="text-blue-600">ZAMORA</span>
          </div>
        </div>

      </div>
    );
  }

  // ==========================================
  // VISTA 2: ENTORNO TECH (MODO OSCURO)
  // ==========================================
  if (view === 'tech') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-300 font-sans animate-in fade-in duration-500 pb-24">
        <FloatingSwitcher current="tech" />

        <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="font-bold text-xl tracking-tight text-white cursor-pointer" onClick={() => setView('landing')}>
              JOSUE<span className="text-blue-500">ZAMORA</span>.
            </div>
            <button onClick={handleTechContact} className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all text-sm flex items-center gap-2">
              <Calendar size={16} /> Auditoría Gratuita
            </button>
          </div>
        </nav>

        <header className="py-24 px-6 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 text-blue-400 text-sm font-semibold mb-6 border border-blue-800/50">
            <Server size={14} /> Soluciones B2B 100% Cloud
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Escala tu negocio sin <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">caos operativo.</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Desarrollo de Sistemas ERP y Aplicaciones Web conectadas a bases de datos en la nube. Diseñamos tu infraestructura digital a medida y accesible desde cualquier dispositivo.
          </p>
        </header>

        <div className="max-w-6xl mx-auto px-6 mb-24">
          <div className="text-center mb-10">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-2">Proyectos y Casos de Éxito</p>
            <h2 className="text-2xl font-bold text-white">Ecosistema actual en desarrollo</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:bg-slate-800 transition-colors group">
              <div className="w-10 h-10 bg-blue-900/50 rounded-lg flex items-center justify-center mb-4 border border-blue-800/50 group-hover:scale-110 transition-transform">
                <Server className="text-blue-400" size={20} />
              </div>
              <h4 className="text-white font-bold mb-1">Casa Seoul</h4>
              <p className="text-xs text-blue-400 font-medium mb-2">ERP Avanzado Multi-Tenant</p>
              <p className="text-sm text-slate-500">Gestión integral de inventario y operaciones comerciales complejas.</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:bg-slate-800 transition-colors group">
              <div className="w-10 h-10 bg-cyan-900/50 rounded-lg flex items-center justify-center mb-4 border border-cyan-800/50 group-hover:scale-110 transition-transform">
                <Code className="text-cyan-400" size={20} />
              </div>
              <h4 className="text-white font-bold mb-1">Tiden Agencia</h4>
              <p className="text-xs text-cyan-400 font-medium mb-2">Arquitectura Web</p>
              <p className="text-sm text-slate-500">Presencia digital de alto rendimiento y optimización de leads.</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:bg-slate-800 transition-colors group">
              <div className="w-10 h-10 bg-indigo-900/50 rounded-lg flex items-center justify-center mb-4 border border-indigo-800/50 group-hover:scale-110 transition-transform">
                <CheckCircle className="text-indigo-400" size={20} />
              </div>
              <h4 className="text-white font-bold mb-1">Studio 3D</h4>
              <p className="text-xs text-indigo-400 font-medium mb-2">ERP Básico Cloud</p>
              <p className="text-sm text-slate-500">Control de servicios de impresión, presupuestos y modelado a medida.</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:bg-slate-800 transition-colors group">
              <div className="w-10 h-10 bg-purple-900/50 rounded-lg flex items-center justify-center mb-4 border border-purple-800/50 group-hover:scale-110 transition-transform">
                <Smartphone className="text-purple-400" size={20} />
              </div>
              <h4 className="text-white font-bold mb-1">Academia Bilingüe</h4>
              <p className="text-xs text-purple-400 font-medium mb-2">Web App + Pasarela</p>
              <p className="text-sm text-slate-500">Plataforma e-learning con integración de pagos internacionales.</p>
            </div>
          </div>
        </div>

        <section className="px-6 pb-20 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900 p-10 rounded-3xl border border-slate-800 hover:border-slate-700 transition-colors relative overflow-hidden">
              <div className="w-14 h-14 bg-blue-900/50 rounded-xl flex items-center justify-center mb-8 border border-blue-800/50">
                <Server className="text-blue-400" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Sistemas ERP 100% Cloud</h3>
              <p className="text-blue-400 font-semibold mb-6">Modelo de suscripción para PYMES</p>
              <p className="text-slate-400 mb-8">Soluciones en la nube sin instalaciones locales. Control de inventario, ventas multi-sucursal y reportes en tiempo real conectados a bases de datos robustas (PostgreSQL).</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3"><CheckCircle size={18} className="text-blue-500" /> Arquitectura Multi-tenant escalable</li>
                <li className="flex items-center gap-3"><CheckCircle size={18} className="text-blue-500" /> SLA de Mantenimiento y Backups incluidos</li>
              </ul>
            </div>

            <div className="bg-slate-900 p-10 rounded-3xl border border-slate-800 hover:border-slate-700 transition-colors relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-900 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
              <div className="w-14 h-14 bg-cyan-900/50 rounded-xl flex items-center justify-center mb-8 border border-cyan-800/50 relative z-10">
                <Code className="text-cyan-400" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Aplicaciones Web a Medida</h3>
              <p className="text-cyan-400 font-semibold mb-6 relative z-10">Cotización tras evaluación de requerimientos</p>
              <p className="text-slate-400 mb-8 relative z-10">Desarrollamos la presencia digital de tu marca o plataformas interactivas complejas (SaaS) con pasarelas de pago y bases de datos personalizadas.</p>
              <ul className="space-y-3 mb-8 relative z-10">
                <li className="flex items-center gap-3"><CheckCircle size={18} className="text-cyan-500" /> Integración de pagos (Stripe, MercadoPago, etc)</li>
                <li className="flex items-center gap-3"><CheckCircle size={18} className="text-cyan-500" /> React, Next.js y código limpio de alta velocidad</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="bg-gradient-to-r from-blue-900/20 to-slate-900 border border-blue-900/30 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-2/3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/50 text-blue-300 text-xs font-semibold mb-4 border border-blue-800">
                <ShieldCheck size={14} /> La Ventaja Competitiva
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">¿Por qué trabajar con Josue Zamora?</h3>
              <p className="text-slate-400 mb-4 leading-relaxed">
                La mayoría de los programadores solo saben escribir código; la mayoría de los consultores de negocios no entienden de bases de datos. <strong>Yo hablo ambos idiomas.</strong>
              </p>
              <p className="text-slate-400 leading-relaxed">
                Mi formación dual en <span className="text-white font-medium">Ingeniería de Sistemas y Ciencias de la Comunicación</span> me permite entender el "dolor" operativo de tu empresa, estructurar la solución a nivel técnico (PostgreSQL/React) y entregarte un sistema que tu equipo realmente va a querer usar.
              </p>
            </div>
            <div className="md:w-1/3 flex justify-center">
              <button onClick={handleTechContact} className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2">
                <MessageSquare size={20} /> Empecemos tu proyecto
              </button>
            </div>
          </div>
        </section>

        <UniversalFooter mode="tech" />
      </div>
    );
  }

  // ==========================================
  // VISTA 3: ENTORNO INMOBILIARIO (MODO CLARO)
  // ==========================================
  if (view === 'realestate') {
    return (
      <div className="min-h-screen bg-stone-50 text-slate-800 font-sans animate-in fade-in duration-500 pb-24">
        <FloatingSwitcher current="realestate" />

        <nav className="border-b border-stone-200 bg-white/80 backdrop-blur-md sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="font-bold text-xl tracking-tight text-slate-900 cursor-pointer" onClick={() => setView('landing')}>
              JOSUE<span className="text-stone-400 font-light">ZAMORA</span>.
            </div>
            <button onClick={handleCalendarClick} className="bg-slate-900 text-white px-5 py-2 rounded-lg font-medium hover:bg-slate-800 transition-all text-sm flex items-center gap-2">
              Agendar Visita
            </button>
          </div>
        </nav>

        <header className="py-24 px-6 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-200/50 text-stone-700 text-sm font-semibold mb-6 border border-stone-300/50">
            <Building size={14} /> Asesoría Premium
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight font-serif">
            Tu próxima inversión,<br /><span className="text-stone-500 italic">asegurada.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10">
            Cartera de propiedades seleccionadas y gestión comercial estratégica para maximizar el valor de tu inmueble en el mercado limeño.
          </p>
        </header>

        <section className="px-6 max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <h3 className="text-2xl font-bold text-slate-900">Catálogo Exclusivo</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {properties.map(prop => (
              <div key={prop.id} className="bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="h-56 overflow-hidden relative">
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur text-slate-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm">
                    {prop.type}
                  </div>
                  <img src={prop.image} alt={prop.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 text-stone-500 text-sm mb-3 font-medium">
                    <MapPin size={14} /> Lima, Perú
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{prop.title}</h4>
                  <p className="text-2xl font-serif text-slate-700 mb-6">{prop.price}</p>
                  <div className="border-t border-stone-100 pt-4 flex justify-between items-center">
                    <span className="text-sm text-stone-500 font-medium">{prop.details}</span>
                    <button className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden flex flex-col md:flex-row gap-12 items-center mb-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-stone-500 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>

            <div className="md:w-1/2 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-stone-300 text-xs font-semibold mb-6 border border-white/10 uppercase tracking-widest">
                <Search size={14} /> Servicio Especializado
              </div>
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">Property Hunter<br /><span className="italic text-stone-400">Búsqueda a medida.</span></h3>
              <p className="text-slate-400 mb-6 text-lg">¿No encuentras lo que buscas en el catálogo público? Muchas de mis propiedades de alto valor se manejan <strong className="text-white">Off-Market</strong> (fuera del mercado).</p>
              <p className="text-slate-400">Dime exactamente qué necesitas, tu presupuesto, y yo me encargo de rastrear, filtrar y negociar la mejor opción para ti.</p>
            </div>

            <div className="md:w-1/2 w-full relative z-10 bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
              <form onSubmit={handleHunterSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Tu Nombre</label>
                  <input
                    type="text"
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stone-500 transition-colors"
                    value={hunterForm.nombre}
                    onChange={(e) => setHunterForm({ ...hunterForm, nombre: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Qué buscas</label>
                    <select
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stone-500 transition-colors"
                      value={hunterForm.tipo}
                      onChange={(e) => setHunterForm({ ...hunterForm, tipo: e.target.value })}
                    >
                      <option>Departamento</option>
                      <option>Casa / Residencia</option>
                      <option>Local Comercial</option>
                      <option>Terreno</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Presupuesto ($)</label>
                    <input
                      type="text"
                      placeholder="Ej. $200k - $300k"
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stone-500 transition-colors"
                      value={hunterForm.presupuesto}
                      onChange={(e) => setHunterForm({ ...hunterForm, presupuesto: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Zonas de interés</label>
                  <input
                    type="text"
                    placeholder="Ej. Miraflores, San Isidro, Surco..."
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stone-500 transition-colors"
                    value={hunterForm.ubicacion}
                    onChange={(e) => setHunterForm({ ...hunterForm, ubicacion: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Requisitos imprescindibles</label>
                  <textarea
                    rows="2"
                    placeholder="Ej. Cerca a parque, mínimo 3 habitaciones, 1er piso..."
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-stone-500 transition-colors resize-none"
                    value={hunterForm.detalles}
                    onChange={(e) => setHunterForm({ ...hunterForm, detalles: e.target.value })}
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-white text-slate-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-stone-200 transition-colors mt-2">
                  <MessageSquare size={18} /> Iniciar búsqueda por WhatsApp
                </button>
              </form>
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center mb-24 shadow-sm">
            <div className="md:w-2/3">
              <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">El valor de un asesor integral</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Mi trabajo no es simplemente abrir la puerta de una propiedad para mostrártela. Mi enfoque está en <strong>proteger tu capital</strong>.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Aplicando análisis de datos duros (Ingeniería) y estrategias de negociación de alto nivel (Comunicaciones), garantizo que cada transacción de compra, venta o alquiler se cierre en las condiciones más rentables y seguras para ti.
              </p>
            </div>
            <div className="md:w-1/3 flex justify-center">
              <button onClick={handleCalendarClick} className="w-full md:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-md flex items-center justify-center gap-2">
                <Calendar size={20} /> Agendar Cita
              </button>
            </div>
          </div>

        </section>

        <UniversalFooter mode="realestate" />
      </div>
    );
  }
}
import Navbar from "./components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f0f12] text-zinc-100">
      <Navbar />

      {/* Hero */}
      <section
        id="inicio"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(34,211,238,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_60%,rgba(139,92,246,0.08),transparent)]" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0f0f12] to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in-up">
          <span className="inline-block rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-400 mb-6">
            La herramienta que tu equipo necesitaba
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            Gestiona tareas y tiempo{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              sin esfuerzo
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-4 text-base font-semibold text-zinc-900 shadow-lg shadow-cyan-500/30 hover:bg-cyan-400 hover:shadow-cyan-400/40 transition-all animate-glow-pulse"
            >
              Comenzar ahora
            </Link>
            <Link
              href="#caracteristicas"
              className="inline-flex items-center justify-center rounded-full border border-zinc-600 bg-zinc-800/50 px-8 py-4 text-base font-semibold text-white hover:bg-zinc-700/50 transition-colors"
            >
              Ver características
            </Link>
          </div>
        </div>

        {/* Floating card mockup - app window with scrolling icons */}
        <div className="relative z-10 mt-16 w-full max-w-3xl mx-auto animate-float">
          <div className="rounded-2xl border border-zinc-700/50 bg-zinc-900/80 backdrop-blur-xl p-6 shadow-2xl shadow-black/50 overflow-hidden">
            <div className="flex gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            {/* News-ticker style: strip scrolls left, clipped by this container */}
            <div
              className="overflow-hidden w-full"
              style={{
                maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              }}
            >
              <div
                className="flex w-max gap-8 py-2 pr-8"
                style={{
                  animation: "marquee-left 20s linear infinite",
                  willChange: "transform",
                }}
              >
                {/* Two identical sets for seamless loop (each set = 50% of total, so -50% brings the next set into place) */}
                {[1, 2].map((set) => (
                  <div key={set} className="flex items-center gap-8 shrink-0">
                    {/* PDF */}
                    <div className="flex items-center gap-2 rounded-lg bg-zinc-800/80 px-4 py-3 border border-zinc-700/50 shrink-0">
                      <svg className="w-8 h-8 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M14 2v6h6" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M8 13h2M8 17h2M12 13h4M12 17h2" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      <span className="text-xs font-medium text-zinc-400">PDF</span>
                    </div>
                    {/* Excel */}
                    <div className="flex items-center gap-2 rounded-lg bg-zinc-800/80 px-4 py-3 border border-zinc-700/50 shrink-0">
                      <svg className="w-8 h-8 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                        <path d="M14 2v6h6" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M8 10h8M8 14h8M8 18h5" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      <span className="text-xs font-medium text-zinc-400">Excel</span>
                    </div>
                    {/* Clock */}
                    <div className="flex items-center gap-2 rounded-lg bg-zinc-800/80 px-4 py-3 border border-zinc-700/50 shrink-0">
                      <svg className="w-8 h-8 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                        <circle cx="12" cy="12" r="10" stroke="#22d3ee" strokeWidth="2" fill="none"/>
                        <path d="M12 6v6l4 2" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <span className="text-xs font-medium text-zinc-400">Tiempo</span>
                    </div>
                    {/* Money */}
                    <div className="flex items-center gap-2 rounded-lg bg-zinc-800/80 px-4 py-3 border border-zinc-700/50 shrink-0">
                      <svg className="w-8 h-8 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="#eab308" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <span className="text-xs font-medium text-zinc-400">Costos</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Características */}
      <section
        id="caracteristicas"
        className="relative py-24 px-4 border-t border-zinc-800/50"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Todo lo que necesitas en un solo lugar
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Tareas y proyectos",
                desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                icon: "📋",
              },
              {
                title: "Tiempo en tiempo real",
                desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
                icon: "⏱️",
              },
              {
                title: "Colaboración en equipo",
                desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
                icon: "👥",
              },
              {
                title: "Reportes e insights",
                desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
                icon: "📊",
              },
              {
                title: "Integraciones",
                desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
                icon: "🔌",
              },
              {
                title: "Seguridad y privacidad",
                desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
                icon: "🔒",
              },
            ].map((feature, i) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-zinc-700/50 bg-zinc-900/50 p-6 hover:border-cyan-500/40 hover:bg-zinc-800/50 transition-all duration-300"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <span className="text-3xl mb-4 block">{feature.icon}</span>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section
        id="como-funciona"
        className="relative py-24 px-4 bg-zinc-900/30 border-t border-zinc-800/50"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Cómo funciona
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tres pasos para empezar.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Contactanos", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Crea tu cuenta en menos de un minuto." },
              { step: "02", title: "Cotiza", text: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Invita a tu equipo." },
              { step: "03", title: "Empieza a trabajar", text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip." },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-500/20 text-cyan-400 font-bold text-xl mb-4 border border-cyan-500/30">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.text}</p>
                {item.step !== "03" && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section
        id="testimonios"
        className="relative py-24 px-4 bg-zinc-900/30 border-t border-zinc-800/50"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Miles de equipos ya confían en TaskTempo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. TaskTempo nos ha cambiado la forma de trabajar.", name: "María García", role: "CEO, Lorem Inc." },
              { quote: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. La mejor inversión que hemos hecho.", name: "Carlos López", role: "Director de operaciones" },
              { quote: "Ut enim ad minim veniam, quis nostrud exercitation. Recomendamos TaskTempo a todo el mundo.", name: "Ana Martínez", role: "Fundadora, Ipsum Labs" },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-zinc-700/50 bg-zinc-900/50 p-6"
              >
                <p className="text-zinc-300 text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-zinc-500">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="relative py-24 px-4 border-t border-zinc-800/50"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Preguntas frecuentes
            </h2>
            <p className="text-zinc-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { q: "¿Qué es TaskTempo?", a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam." },
              { q: "¿Puedo cambiar de plan más tarde?", a: "Sí. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Puedes subir o bajar de plan cuando quieras." },
              { q: "¿Hay período de prueba?", a: "Excepteur sint occaecat cupidatat non proident. Ofrecemos 14 días de prueba gratuita en el plan Pro sin necesidad de tarjeta." },
              { q: "¿Los datos están seguros?", a: "Sunt in culpa qui officia deserunt mollit anim id est laborum. Utilizamos cifrado y cumplimos con las normativas de protección de datos." },
            ].map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-zinc-700/50 bg-zinc-900/50 overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none px-6 py-4 text-white font-medium hover:bg-zinc-800/50 transition-colors">
                  {faq.q}
                  <span className="text-cyan-400 transition-transform group-open:rotate-180">▼</span>
                </summary>
                <p className="px-6 pb-4 text-zinc-400 text-sm leading-relaxed border-t border-zinc-700/30 pt-2">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto / CTA */}
      <section
        id="contacto"
        className="relative py-24 px-4 border-t border-zinc-800/50"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(34,211,238,0.12),transparent)]" />
        <div className="relative max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            ¿Listo para empezar?
          </h2>
          <p className="text-zinc-400 mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Regístrate hoy y prueba TaskTempo gratis durante 14 días.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 rounded-full border border-zinc-600 bg-zinc-800/50 px-5 py-3 text-white placeholder-zinc-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
            />
            <button
              type="submit"
              className="rounded-full bg-cyan-500 px-6 py-3 font-semibold text-zinc-900 hover:bg-cyan-400 transition-colors"
            >
              Solicitar info
            </button>
          </form>
          <p className="text-zinc-500 text-sm mt-4">
            Sin costo alguno, Contactanos!!
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/50 py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link href="#inicio" className="text-lg font-bold text-white">
            Task<span className="text-cyan-400">Tempo</span>
          </Link>
          <ul className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-400">
            <li><Link href="#caracteristicas" className="hover:text-cyan-400 transition-colors">Características</Link></li>
            <li><Link href="#faq" className="hover:text-cyan-400 transition-colors">FAQ</Link></li>
            <li><Link href="#contacto" className="hover:text-cyan-400 transition-colors">Contacto</Link></li>
          </ul>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-zinc-800/50 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} TaskTempo. 
        </div>
      </footer>
    </div>
  );
}

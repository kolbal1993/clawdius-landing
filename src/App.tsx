import { useState } from 'react'

function App() {
  const [showConfig, setShowConfig] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* ===== NAV ===== */}
      <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <span className="font-bold text-xl tracking-tight">Clawdius</span>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
            <button onClick={() => scrollTo('how-it-works')} className="hover:text-gray-900 transition">Hogyan működik</button>
            <button onClick={() => scrollTo('features')} className="hover:text-gray-900 transition">Funkciók</button>
            <button onClick={() => scrollTo('pricing')} className="hover:text-gray-900 transition">Árazás</button>
            <button
              onClick={() => scrollTo('configurator')}
              className="bg-violet-600 text-white px-5 py-2 rounded-xl hover:bg-violet-700 transition font-semibold"
            >
              Saját Agent Beállítása
            </button>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <div className={`w-6 h-0.5 bg-gray-600 mb-1.5 transition ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-6 h-0.5 bg-gray-600 mb-1.5 transition ${isMenuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 bg-gray-600 transition ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-3 text-sm font-medium">
            <button onClick={() => scrollTo('how-it-works')} className="py-2">Hogyan működik</button>
            <button onClick={() => scrollTo('features')} className="py-2">Funkciók</button>
            <button onClick={() => scrollTo('pricing')} className="py-2">Árazás</button>
            <button onClick={() => scrollTo('configurator')} className="bg-violet-600 text-white px-4 py-2 rounded-xl">Saját Agent Beállítása</button>
          </div>
        )}
      </nav>

      {/* ===== HERO ===== */}
      <section className="pt-32 pb-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block bg-violet-100 text-violet-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            🚀 AI Recepciós — percek alatt élesben
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 leading-tight mb-6">
            Az <span className="text-violet-600">AI Recepciósod</span>
            <br />aki soha nem alszik
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Automatikus időpontfoglalás, naptár szinkronizáció és intelligens ügyfélkezelés
            — egyetlen konfigurációs űrlappal. Bármilyen vállalkozáshoz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollTo('configurator')}
              className="bg-violet-600 text-white px-8 py-3.5 rounded-xl text-lg font-semibold hover:bg-violet-700 transition shadow-lg shadow-violet-200"
            >
              🔧 Saját Agent Konfigurálása
            </button>
            <button
              onClick={() => scrollTo('how-it-works')}
              className="border-2 border-gray-200 text-gray-600 px-8 py-3.5 rounded-xl text-lg font-semibold hover:border-gray-300 transition"
            >
              📖 Hogyan működik
            </button>
          </div>

          {/* Industry badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {['Orvosi rendelő', 'Fodrászat', 'Autószerviz', 'Coaching', 'Szépségipar', 'Tanácsadás'].map((item) => (
              <span key={item} className="bg-gray-50 border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-sm font-medium">
                🏢 {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">3 lépés az AI Recepciósig</h2>
          <p className="text-center text-gray-500 mb-12 max-w-lg mx-auto">Percek alatt élesben — nincs fejlesztő, nincs szerver konfiguráció</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Töltsd ki a konfigurációt',
                desc: 'Add meg a szolgáltatásaidat, áraidat, nyitvatartásodat és a brand színeidet. Olyan egyszerű, mint egy Google Form.',
                icon: '📝',
              },
              {
                step: '02',
                title: 'Csatlakoztasd a naptárad',
                desc: 'Kattints egyszer a Google Calendar összekötésére. Az AI automatikusan kezeli a szabad időpontokat.',
                icon: '🔗',
              },
              {
                step: '03',
                title: 'Élesben — azonnal',
                desc: 'Kész! Az AI recepciósod fogadja a foglalásokat, küldi az emlékeztetőket és értesít téged.',
                icon: '🚀',
              },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <span className="text-sm font-bold text-violet-600 bg-violet-50 px-3 py-1 rounded-full">{item.step}</span>
                <h3 className="text-xl font-bold text-gray-900 mt-4 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Mit tud az AI Recepciós?</h2>
          <p className="text-center text-gray-500 mb-12 max-w-lg mx-auto">Több mint egy naptár — intelligens asszisztens a vállalkozásodnak</p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: '💬', title: 'Természetes nyelvű foglalás', desc: 'Az ügyfelek úgy beszélgetnek az AI-vel, mintha egy emberi recepcióssal beszélnének — nincs űrlapkitöltögetés.' },
              { icon: '📅', title: 'Google Calendar szinkron', desc: 'Valós idejű naptár szinkronizáció. Több naptár, több dolgozó, egy rendszer.' },
              { icon: '📧', title: 'Automatikus értesítések', desc: 'Visszaigazoló email az ügyfélnek + értesítés neked. Automatikus emlékeztető 24 órával előtte.' },
              { icon: '🔄', title: 'Átütemezés és lemondás', desc: 'Az AI kezeli az átütemezést és a lemondást is — felszabadítja a blokkolt időpontokat.' },
              { icon: '🎨', title: 'Teljes branding', desc: 'Logó, színek, hangnem — az AI a te márkádat képviseli minden kommunikációban.' },
              { icon: '📊', title: 'Statisztika és elemzés', desc: 'Lásd a foglalási trendeket, kihasználtságot és a legnépszerűbb szolgáltatásokat.' },
              { icon: '🤖', title: 'Intelligens modell routing', desc: 'Egyszerű kérés → olcsó modell, komplex döntés → prémium modell. Optimalizált költségek.' },
              { icon: '🔌', title: 'API & Integrációk', desc: 'Csatlakoztatható bármilyen meglévő rendszerhez. Webhook, REST API, Telegram bot.' },
            ].map((f) => (
              <div key={f.title} className="flex gap-4 p-6 rounded-xl border border-gray-100 hover:border-violet-100 hover:shadow-sm transition">
                <span className="text-2xl">{f.icon}</span>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section id="pricing" className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Egyszerű, átlátható árazás</h2>
          <p className="text-center text-gray-500 mb-12 max-w-lg mx-auto">Indulj el 30 napos ingyenes próbaverzióval — nincs kártya, nincs kötelezettség</p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Starter',
                price: '19',
                desc: 'Egyéni vállalkozóknak, akik automatizálnák a foglalásokat',
                features: ['1 szolgáltatás lista', '1 Google naptár', 'Email értesítések', 'Branding beállítás', 'Emlékeztető 24 óra'],
              },
              {
                name: 'Business',
                price: '49',
                desc: 'Kisebb cégeknek, akik professzionális ügyfélkezelést szeretnének',
                features: ['5 szolgáltatás', '3 Google naptár', 'Email + Telegram', 'Statisztika dashboard', 'Több dolgozó'],
                popular: true,
              },
              {
                name: 'Enterprise',
                price: '99',
                desc: 'Nagyobb cégeknek, teljes testreszabással és API hozzáféréssel',
                features: ['Korlátlan szolgáltatás', '10+ naptár', 'Minden értesítés', 'API hozzáférés', 'White-label opció'],
              },
            ].map((plan) => (
              <div key={plan.name} className={`rounded-2xl p-8 ${plan.popular ? 'bg-violet-600 text-white ring-2 ring-violet-300 scale-105' : 'bg-white border border-gray-100'}`}>
                {plan.popular && <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full mb-4 inline-block">Legnépszerűbb</span>}
                <h3 className={`text-xl font-bold mb-1 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <p className={`text-sm mb-4 ${plan.popular ? 'text-violet-100' : 'text-gray-500'}`}>{plan.desc}</p>
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>${plan.price}</span>
                  <span className={`text-sm ${plan.popular ? 'text-violet-100' : 'text-gray-400'}`}> / hó</span>
                </div>
                <ul className="space-y-2 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${plan.popular ? 'text-violet-50' : 'text-gray-600'}`}>
                      <span>✅</span> {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollTo('configurator')}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition ${plan.popular ? 'bg-white text-violet-700 hover:bg-violet-50' : 'border-2 border-gray-200 text-gray-700 hover:border-violet-300'}`}
                >
                  {plan.popular ? 'Ingyenes próba' : 'Kipróbálom'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONFIGURATOR ===== */}
      <section id="configurator" className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          {!showConfig ? (
            <div className="text-center">
              <span className="text-5xl mb-6 block">🔧</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Állítsd be a saját AI Agent-ed!</h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Töltsd ki az alábbi adatokat, és mi percek alatt élesítjük a te cégedre szabott AI recepciósodat.
              </p>
              <button
                onClick={() => setShowConfig(true)}
                className="bg-violet-600 text-white px-8 py-3.5 rounded-xl text-lg font-semibold hover:bg-violet-700 transition"
              >
                🚀 Kezdjük el!
              </button>
            </div>
          ) : (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Céged AI Recepciósának beállítása</h2>
              <p className="text-sm text-gray-500 mb-8 text-center">
                Az adatokat a Telegramodon keresztül kapom meg, és percek alatt élesítem a rendszert.
              </p>

              <ConfigForm />
            </div>
          )}
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-gray-100 py-10 px-4 text-center text-sm text-gray-400">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-xl">🤖</span>
            <span className="font-bold text-gray-700">Clawdius</span>
          </div>
          <p>© 2026 Clawdius Agent Platform. Minden jog fenntartva.</p>
          <p className="mt-1">clawdius.eu</p>
        </div>
      </footer>
    </div>
  )
}

function ConfigForm() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    companyName: '',
    email: '',
    phone: '',
    service1: '',
    service1Price: '',
    service1Duration: '60',
    haveMoreServices: false,
    calendar: 'google',
    tone: 'professional',
    notes: '',
  })

  const update = (key: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = () => {
    const msg =
`📋 *Új Clawdius Agent konfiguráció!*

*Cég:* ${form.companyName}
*Email:* ${form.email}
*Tel:* ${form.phone}

*Fő szolgáltatás:* ${form.service1} (${form.service1Price} Ft / ${form.service1Duration} perc)
*Több szolgáltatás:* ${form.haveMoreServices ? 'Igen' : 'Nem'}
*Naptár:* ${form.calendar === 'google' ? 'Google Calendar' : 'Más'}
*Hangnem:* ${form.tone === 'professional' ? 'Profi' : form.tone === 'friendly' ? 'Baráti' : 'Fiatalos'}
*Megjegyzés:* ${form.notes || '-'}`

    window.open(`https://t.me/clawdius_bot?text=${encodeURIComponent(msg)}`, '_blank')
    setStep(4)
  }

  if (step === 1) {
    return (
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800">1/3 — Céges adatok</h3>
        <Input label="Cég / vállalkozás neve" value={form.companyName} onChange={(v) => update('companyName', v)} placeholder="pl. ProGumi Pneuszerviz" />
        <Input label="Email cím" value={form.email} onChange={(v) => update('email', v)} placeholder="info@ceged.hu" type="email" />
        <Input label="Telefonszám" value={form.phone} onChange={(v) => update('phone', v)} placeholder="+36 30 123 4567" />
        <Select label="Milyen hangnemben kommunikáljon az AI?" value={form.tone} onChange={(v) => update('tone', v)}
          options={[
            { value: 'professional', label: 'Profi / Üzleti' },
            { value: 'friendly', label: 'Baráti / Közvetlen' },
            { value: 'casual', label: 'Fiatalos / Laza' },
          ]}
        />
        <button onClick={() => setStep(2)} className="w-full bg-violet-600 text-white py-3 rounded-xl font-semibold hover:bg-violet-700 transition">Tovább ➡️</button>
      </div>
    )
  }

  if (step === 2) {
    return (
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800">2/3 — Szolgáltatások</h3>
        <Input label="Fő szolgáltatás neve" value={form.service1} onChange={(v) => update('service1', v)} placeholder="pl. Szezonális gumicsere" />
        <Input label="Ár (Ft)" value={form.service1Price} onChange={(v) => update('service1Price', v)} placeholder="15000" type="number" />
        <Select label="Időtartam (perc)" value={form.service1Duration} onChange={(v) => update('service1Duration', v)}
          options={[
            { value: '15', label: '15 perc' },
            { value: '30', label: '30 perc' },
            { value: '60', label: '1 óra' },
            { value: '90', label: '1.5 óra' },
            { value: '120', label: '2 óra' },
          ]}
        />
        <label className="flex items-center gap-3 text-gray-700 cursor-pointer">
          <input type="checkbox" checked={form.haveMoreServices} onChange={(e) => update('haveMoreServices', e.target.checked)} className="w-5 h-5 accent-violet-600" />
          Több szolgáltatásom is van (később részletezem)
        </label>
        <div className="flex gap-3">
          <button onClick={() => setStep(1)} className="flex-1 border-2 border-gray-200 py-3 rounded-xl font-semibold hover:border-gray-300 transition">⬅️ Vissza</button>
          <button onClick={() => setStep(3)} className="flex-1 bg-violet-600 text-white py-3 rounded-xl font-semibold hover:bg-violet-700 transition">Tovább ➡️</button>
        </div>
      </div>
    )
  }

  if (step === 3) {
    return (
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800">3/3 — Integráció</h3>
        <Select label="Melyik naptárat használod?" value={form.calendar} onChange={(v) => update('calendar', v)}
          options={[
            { value: 'google', label: 'Google Calendar' },
            { value: 'other', label: 'Mást használok (egyedi megoldás)' },
          ]}
        />
        <textarea
          placeholder="Bármi egyéb megjegyzés? (pl. nyitvatartás, speciális igények)"
          value={form.notes}
          onChange={(e) => update('notes', e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 min-h-[100px] resize-none"
        />
        <div className="bg-violet-50 border border-violet-100 rounded-xl p-4 text-sm text-violet-700">
          💡 A konfigurációt a Telegram-on keresztül küldöd el nekem. A megadott adatok alapján percek alatt élesítem a rendszert!
        </div>
        <div className="flex gap-3">
          <button onClick={() => setStep(2)} className="flex-1 border-2 border-gray-200 py-3 rounded-xl font-semibold hover:border-gray-300 transition">⬅️ Vissza</button>
          <button onClick={handleSubmit} className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition">
            📤 Küldés Telegramra
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="text-center py-10">
      <span className="text-5xl block mb-4">🎉</span>
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Köszönjük!</h3>
      <p className="text-gray-500">A konfiguráció továbbítva. Rövidesen kereslek a részletekkel!</p>
      <button onClick={() => setStep(1)} className="mt-6 text-violet-600 font-semibold hover:underline text-sm">Új konfiguráció</button>
    </div>
  )
}

function Input({ label, value, onChange, placeholder, type = 'text' }: {
  label: string; value: string; onChange: (v: string) => void; placeholder: string; type?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
      />
    </div>
  )
}

function Select({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 bg-white"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}

export default App

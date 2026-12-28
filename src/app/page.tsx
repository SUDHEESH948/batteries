'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, BatteryCharging, CarFront, ChevronRight, House, MapPin, Menu, MessageCircle, Navigation, Phone, ShieldCheck, Store, Sun, X, Zap } from 'lucide-react'
import { motion, MotionConfig } from 'motion/react'

const phone = '+91 98950 86482'
const alternate = '+91 76026 20010'
const tel = 'tel:+919895086482'
const address = 'C K Center, C V Junction, Ponnani, Kerala – 679577, India'
const gst = '32AXGPM2953H1ZJ'
const place = encodeURIComponent('Shaji Battery House, C K Center, C V Junction, Ponnani, Kerala 679577, India')
const directions = `https://www.google.com/maps/dir/?api=1&destination=${place}`
const whatsapp = (message = 'Hello Shaji Battery House, I’d like to enquire about your batteries and power backup solutions.') => `https://wa.me/919895086482?text=${encodeURIComponent(message)}`
const image = (file: string) => `/images/${file}`
const video = (file: string) => `/video/${file}`
const nav = [['Home', 'home'], ['About Us', 'about'], ['Products', 'products'], ['Brands', 'brands'], ['Contact', 'contact']]
const filters = ['All Products', 'Vehicle Batteries', 'Tubular Batteries', 'Home UPS', 'Online UPS', 'Solar Solutions'] as const
type Filter = typeof filters[number]

const categories: { name: string; description: string; filter: Filter; badge?: string }[] = [
  { name: 'Car Batteries', description: 'Dependable starting power for hatchbacks, sedans and SUVs.', filter: filters[1] },
  { name: 'Two-Wheeler Batteries', description: 'Compact, reliable batteries for motorcycles and scooters.', filter: filters[1] },
  { name: 'Commercial Vehicle Batteries', description: 'Heavy-duty starting power for trucks and commercial fleets.', filter: filters[1] },
  { name: 'Tubular Batteries', description: 'Deep-cycle batteries designed for inverter power backup.', filter: filters[2] },
  { name: 'Home UPS', description: 'Keep essential appliances running when the power goes out.', filter: filters[3] },
  { name: 'Online UPS', description: 'Continuous backup for sensitive equipment and business needs.', filter: filters[4] },
  { name: 'On-Grid Solar', description: 'Grid-tied solar systems eligible for up to ₹78,000 government subsidy.', filter: filters[5], badge: 'Up to ₹78,000 Subsidy' },
  { name: 'Off-Grid Solar', description: 'Independent solar power with battery backup for uninterrupted energy.', filter: filters[5] },
  { name: 'Solar Panels & Inverters', description: 'Complete solar solutions for homes, shops and commercial buildings.', filter: filters[5] },
]

const products: { brand: string; name: string; category: number; badge?: string }[] = [
  { brand: 'AMARON', name: 'Amaron FLO', category: 0 },
  { brand: 'EXIDE', name: 'Exide Xplore', category: 1 },
  { brand: 'BOSCH', name: 'Bosch Commercial Vehicle Battery', category: 2 },
  { brand: 'EXIDE', name: 'Exide Inva Tubular', category: 3 },
  { brand: 'LUMINOUS', name: 'Luminous Eco Volt Neo', category: 4 },
  { brand: 'MICROTEK', name: 'Microtek Online UPS', category: 5 },
  { brand: 'TATA POWER SOLAR', name: 'Tata Power On-Grid Solar', category: 6, badge: '₹78,000 Subsidy' },
  { brand: 'V-GUARD', name: 'V-Guard Off-Grid Solar', category: 7 },
  { brand: 'LUMINOUS', name: 'Luminous Solar Power System', category: 8 },
  { brand: 'MICROTEK', name: 'Microtek Solar PCU', category: 7 },
]

const brands = [
  { name: 'AMARON', file: 'amaron.webp' },
  { name: 'EXIDE', file: 'exide.webp' },
  { name: 'BOSCH', file: 'bosch.webp' },
  { name: 'MICROTEK', file: 'microtek.svg' },
  { name: 'LUMINOUS', file: 'luminous.svg' },
  { name: 'V-GUARD', file: 'vguard.svg' },
  { name: 'TATA POWER SOLAR', file: 'tata.svg' },
]

const solutions = [
  { icon: CarFront, title: 'Automotive Power', description: 'Battery solutions for different vehicle categories.', filter: filters[1] },
  { icon: House, title: 'Home Power Backup', description: 'Tubular batteries and home UPS systems.', filter: filters[3] },
  { icon: Zap, title: 'Business Power Backup', description: 'Online UPS solutions for commercial requirements.', filter: filters[4] },
  { icon: Sun, title: 'Solar Power Solutions', description: 'On-Grid (up to ₹78,000 subsidy), Off-Grid & complete solar systems.', filter: filters[5] },
]

const productVideos = [
  {
    title: 'Vion LFP 12320 (200Ah)',
    tag: 'LITHIUM-ION BATTERY',
    spec: '12.8V · 200Ah · Smart BMS · 60-Month Warranty',
    file: 'vion-lfp-200ah.mp4',
    poster: 'vion-lfp-200ah.webp',
    category: 'Home UPS',
  },
  {
    title: 'Vion PowerStack 2.0 (2400VA)',
    tag: 'HYBRID SOLAR PCU',
    spec: '25.6V 100Ah LFP · 2-in-1 Integrated · Solar Ready',
    file: 'vion-powerstack-2.mp4',
    poster: 'vion-powerstack-2.webp',
    category: 'Solar Panels & Inverters',
  },
  {
    title: 'Vion LFP 12160 (100Ah)',
    tag: 'LITHIUM-ION BATTERY',
    spec: '12.8V · 100Ah · Wall Mountable · 3000+ Cycles',
    file: 'vion-lfp-100ah.mp4',
    poster: 'vion-lfp-100ah.webp',
    category: 'Home UPS',
  },
  {
    title: 'Vion PowerStack 1.0 (1100VA)',
    tag: '2-IN-1 SOLAR INVERTER',
    spec: '12.8V 100Ah LFP · Compact Wall Mount · Zero Maintenance',
    file: 'vion-powerstack-1.mp4',
    poster: 'vion-powerstack-1.webp',
    category: 'Off-Grid Solar',
  },
]

const shell = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12'
const button = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg px-5 py-2.5 text-sm font-bold transition-colors'
const yellow = `${button} bg-yellow text-navy hover:bg-[#ffda54]`
const outline = `${button} border border-navy/25 text-navy hover:border-navy hover:bg-mist`
const field = 'mt-2 min-h-12 w-full rounded-lg border border-[#c6ced8] bg-white px-3.5 text-sm font-normal text-navy'

function Wordmark({ light = false }: { light?: boolean }) {
  return <a href="#home" className={`inline-flex min-h-11 items-center gap-3 ${light ? 'text-white' : 'text-navy'}`} aria-label="Shaji Battery House home">
    <span className="grid size-10 shrink-0 place-items-center rounded-[9px] bg-yellow text-navy"><Zap size={23} strokeWidth={2.6} fill="currentColor" aria-hidden /></span>
    <span className="flex flex-col"><span className="font-display text-[22px] leading-none font-extrabold tracking-[-0.055em]">SHAJI</span><span className="mt-1 text-xs leading-none font-bold tracking-[0.11em]">BATTERY HOUSE</span></span>
  </a>
}

function Photo({ file, alt, className = '', eager = false }: { file: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`grid place-items-center bg-[#273752] text-white ${className}`}><BatteryCharging size={30} aria-hidden /></div>
  return <img src={image(file)} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} onError={() => setFailed(true)} className={className} />
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`flex items-center gap-2.5 text-sm font-bold tracking-[0.14em] uppercase ${light ? 'text-yellow' : 'text-navy'}`}><span className="h-[3px] w-6 shrink-0 rounded-full bg-yellow" aria-hidden />{children}</div>
}

function SectionHeading({ label, title, description, light = false }: { label: string; title: string; description?: string; light?: boolean }) {
  return <motion.div initial={{ y: 8 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.45 }} className="max-w-2xl">
    <Eyebrow light={light}>{label}</Eyebrow>
    <h2 className={`mt-3 text-[clamp(1.95rem,3.5vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.045em] ${light ? 'text-white' : 'text-navy'}`}>{title}</h2>
    {description && <p className={`mt-4 max-w-xl text-base leading-7 ${light ? 'text-slate-200' : 'text-steel'}`}>{description}</p>}
  </motion.div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)
  const select = (id: string) => { setOpen(false); setCurrent(id) }
  const linkClass = (id: string) => `relative flex min-h-11 items-center py-2 text-sm font-semibold text-navy after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:bg-yellow after:transition-transform hover:after:scale-x-100 ${current === id ? 'after:scale-x-100' : 'after:scale-x-0'}`
  return (
    <header className="sticky top-0 z-30 border-b border-navy/10 bg-white" onKeyDown={(event) => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() } }}>
      <div className={`${shell} flex h-[68px] items-center justify-between gap-3 lg:h-[76px]`}>
        <Wordmark />
        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => select(id)} className={linkClass(id)}>{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={tel} className={`${yellow} hidden sm:inline-flex`}><Phone size={16} />Call Now</a>
          <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} className="grid size-11 place-items-center rounded-lg border border-navy/15 text-navy lg:hidden">{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!open} className="border-t border-navy/10 lg:hidden">
        <div className={`${shell} flex flex-col items-start py-3`}>{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => select(id)} className={linkClass(id)}>{label}</a>)}</div>
      </nav>
    </header>
  )
}

function Hero() {
  return <>
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[#0a172a] text-white">
      <motion.div initial={{ opacity: 0.65, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.95 }} className="absolute inset-x-0 bottom-0 -z-20 h-[300px] sm:h-[365px] lg:inset-0 lg:h-auto">
        <Photo file="hero.webp" alt="" eager className="h-full w-full object-cover object-right sm:object-[75%_center] motion-safe:lg:animate-drift lg:object-[center_55%]" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0a172a_49%,transparent_84%)] lg:bg-[linear-gradient(90deg,#0a172a_3%,#0a172a_24%,#0a172a00_68%)]" />
      <div className={`${shell} flex min-h-[650px] items-start pt-13 pb-[265px] sm:min-h-[690px] sm:pt-16 sm:pb-[310px] lg:min-h-[552px] lg:items-center lg:py-17`}>
        <motion.div initial={{ y: 12 }} animate={{ y: 0 }} transition={{ duration: 0.65 }} className="max-w-[650px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow/40 bg-[#192237] px-3 py-2 text-xs font-bold tracking-[0.13em] text-yellow uppercase"><Zap size={14} fill="currentColor" /> Batteries &amp; Power Backup</div>
          <h1 id="hero-title" className="mt-5 text-[clamp(2.65rem,6vw,5.1rem)] leading-[1.01] font-extrabold tracking-[-0.06em]">Reliable Power.<br />Every Journey.<br /><span className="text-yellow">Every Home.</span></h1>
          <p className="mt-5 max-w-[435px] text-base leading-7 text-[#dce4ef] lg:mt-6 lg:text-[17px]">Discover dependable vehicle batteries, home UPS systems and power backup solutions from leading battery brands.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#products" className={`${yellow} min-h-12`}>Explore Products <ArrowRight size={17} /></a>
            <a href="#contact" className={`${button} min-h-12 border border-white/50 bg-navy/60 text-white hover:bg-white hover:text-navy`}>Contact Us <ArrowUpRight size={16} /></a>
          </div>
        </motion.div>
      </div>
    </section>
    <div className="border-b border-[#dde3eb] bg-mist">
      <div className={`${shell} grid gap-y-1 py-3 sm:grid-cols-3 sm:py-0`}>
        {[
          { icon: ShieldCheck, title: 'Leading Battery Brands', text: 'Trusted names in power' },
          { icon: BatteryCharging, title: 'Vehicle, Home & Business', text: 'Power for every need' },
          { icon: MapPin, title: 'Local Support in Ponnani', text: 'Talk to our team' },
        ].map(({ icon: Icon, title, text }) => <div key={title} className="flex items-center gap-3 py-2 sm:min-h-[89px] sm:px-4 sm:not-first:border-l sm:not-first:border-[#dde3eb] lg:gap-4 lg:px-8 first:sm:pl-0">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#e6ca76] bg-[#fff5d4] text-navy"><Icon size={20} aria-hidden /></span><span><strong className="block text-sm font-bold text-navy">{title}</strong><span className="mt-0.5 block text-sm text-steel">{text}</span></span>
        </div>)}
      </div>
    </div>
  </>
}

function BrandShowcase() {
  const [paused, setPaused] = useState(false)
  return <section id="brands" className="border-y border-[#dee4eb] bg-white py-11 lg:py-14">
    <div className={`${shell} flex flex-wrap items-center justify-between gap-4`}><div><Eyebrow>Our Brands</Eyebrow><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy">Leading names in power</h2></div><button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} className={outline}>{paused ? 'Resume carousel' : 'Pause carousel'}</button></div>
    <div className={`${shell} mt-7`}>
      <div className="group overflow-hidden rounded-xl border border-[#dee4eb] bg-white [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
        <div className="flex w-max motion-safe:animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center" style={paused ? { animationPlayState: 'paused' } : undefined}>
          {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy ? true : undefined} className={`flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center ${copy ? 'motion-reduce:hidden' : ''}`}>
            {brands.map((brand) => <li key={brand.name} className="flex h-[92px] w-[158px] items-center justify-center border-r border-[#edf0f3] px-4 md:w-[230px]"><Photo file={brand.file} alt={copy ? '' : brand.name} className="h-10 w-[125px] object-contain" /></li>)}
          </ul>)}
        </div>
      </div>
    </div>
  </section>
}

export default function App() {
  const [filter, setFilter] = useState<Filter>(filters[0])
  const [subcategory, setSubcategory] = useState<number | null>(null)
  const [formCategory, setFormCategory] = useState('')
  const [message, setMessage] = useState('')
  const [enquiryLink, setEnquiryLink] = useState('')
  const [year, setYear] = useState(2026)
  useEffect(() => { setYear(new Date().getFullYear()) }, [])
  const displayed = products.filter((product) => (filter === filters[0] || categories[product.category].filter === filter) && (subcategory === null || product.category === subcategory))
  function selectFilter(next: Filter, category: number | null = null) { setFilter(next); setSubcategory(category) }
  function enquire(product: typeof products[number]) {
    setFormCategory(categories[product.category].name)
    setMessage(`I'd like to enquire about ${product.name}. Please share available models and capacities.`)
    setEnquiryLink('')
  }
  function handleEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const text = `Hello Shaji Battery House, I'd like to make an enquiry.\n\nName: ${String(data.get('name')).trim()}\nPhone: ${String(data.get('phone')).trim()}\nCategory: ${data.get('category')}\nMessage: ${String(data.get('message')).trim()}`
    const link = whatsapp(text)
    window.open(link, '_blank', 'noopener,noreferrer')
    setEnquiryLink(link)
  }

  return <MotionConfig reducedMotion="user">
    <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-24 rounded-lg bg-yellow px-4 py-3 font-bold text-navy focus:translate-y-0">Skip to content</a>
    <Header />
    <main id="main">
      <Hero />
      <section id="products" className="bg-white py-14 lg:py-[76px]">
        <div className={shell}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-9">
            <SectionHeading label="Product Categories" title="Find the right power solution." description="From daily commutes to uninterrupted backup, explore batteries and UPS systems for every need." />
            <a href="#featured" onClick={() => selectFilter(filters[0])} className={`${outline} shrink-0`}>View All Products <ArrowDown size={16} /></a>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => <article key={category.name} className="group flex flex-col overflow-hidden rounded-xl border border-[#dce2e9] bg-white transition-shadow hover:shadow-lg">
              <div className="aspect-[1.95] overflow-hidden bg-mist"><Photo file={`product-${index}.webp`} alt={category.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="flex flex-1 flex-col px-5 pt-5 pb-3 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl leading-tight font-extrabold text-navy">{category.name}</h3>
                  {category.badge && <span className="inline-flex items-center rounded-full border border-yellow bg-[#fff5d4] px-2.5 py-0.5 text-xs font-bold text-navy">{category.badge}</span>}
                </div>
                <p className="mt-2 mb-2 flex-1 text-sm leading-6 text-steel">{category.description}</p>
                <a href="#featured" onClick={() => selectFilter(category.filter, index)} aria-label={`Explore ${category.name}`} className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-navy hover:underline">Explore Products <ArrowRight size={16} /></a>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <BrandShowcase />
      <section id="videos" className="bg-white py-14 lg:py-20">
        <div className={shell}>
          <SectionHeading label="Product Showcase" title="See our lithium & solar systems in action" description="Explore compact, maintenance-free lithium batteries and integrated solar backup systems available at Shaji Battery House." />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {productVideos.map((item) => <article key={item.file} className="flex flex-col overflow-hidden rounded-xl border border-[#dce2e9] bg-white shadow-xs">
              <div className="aspect-[9/16] bg-[#0a172a]">
                <video controls playsInline preload="metadata" poster={video(item.poster)} className="h-full w-full object-cover">
                  <source src={video(item.file)} type="video/mp4" />
                </video>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-bold tracking-[0.13em] text-steel">{item.tag}</p>
                <h3 className="mt-1.5 text-lg font-extrabold text-navy">{item.title}</h3>
                <p className="mt-1 mb-4 flex-1 text-xs leading-5 text-steel">{item.spec}</p>
                <div className="flex gap-2">
                  <a href="#enquiry" onClick={() => { setFormCategory(item.category); setMessage(`I'd like to enquire about ${item.title}. Please share price and availability.`); setEnquiryLink('') }} className={`${yellow} flex-1`}>Enquire Now</a>
                  <a href={whatsapp(`Hello Shaji Battery House, I'd like to enquire about ${item.title}.`)} target="_blank" rel="noreferrer" aria-label={`Ask about ${item.title} on WhatsApp`} className={`${outline} min-w-11 px-3`}><MessageCircle size={18} /></a>
                </div>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <section id="featured" className="bg-mist py-14 lg:py-20">
        <div className={shell}>
          <SectionHeading label="Featured Products" title="Explore batteries and UPS systems" description="Browse product ranges and ask our team about the right model, capacity and current availability." />
          <div role="group" aria-label="Filter featured products" className="mt-7 flex flex-wrap gap-2.5">
            {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item && subcategory === null} onClick={() => selectFilter(item)} className={`${button} border ${filter === item && subcategory === null ? 'border-navy bg-navy text-white' : 'border-[#bdc7d4] bg-white text-navy hover:border-navy'}`}>{item}</button>)}
            {subcategory !== null && <button type="button" onClick={() => selectFilter(filter)} className={`${button} bg-yellow text-navy`} aria-label={`Clear ${categories[subcategory].name} filter`}>{categories[subcategory].name}<X size={16} /></button>}
          </div>
          <p role="status" className="mt-5 mb-4 text-sm text-steel">{displayed.length} {displayed.length === 1 ? 'product range' : 'product ranges'} · Images are illustrative</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((product) => <article key={product.name} className="group flex flex-col overflow-hidden rounded-xl border border-[#dce2e9] bg-white">
              <div className="aspect-[2.2] overflow-hidden bg-mist"><Photo file={`product-${product.category}.webp`} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold tracking-[0.13em] text-steel">{product.brand}</p>
                  {product.badge && <span className="inline-flex items-center rounded-full border border-yellow bg-[#fff5d4] px-2.5 py-0.5 text-xs font-bold text-navy">{product.badge}</span>}
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-navy">{product.name}</h3><p className="mt-1.5 mb-4 flex-1 text-sm text-steel">{categories[product.category].name}</p>
                <div className="flex gap-2"><a href="#enquiry" onClick={() => enquire(product)} className={`${yellow} flex-1`}>Enquire Now</a><a href={whatsapp(`Hello Shaji Battery House, I'd like to enquire about ${product.name}.`)} target="_blank" rel="noreferrer" aria-label={`Ask about ${product.name} on WhatsApp`} className={`${outline} min-w-11 px-3`}><MessageCircle size={19} /></a></div>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <section id="about" className="bg-white py-14 lg:py-22">
        <div className={`${shell} grid items-center gap-8 lg:grid-cols-2 lg:gap-16`}>
          <div className="relative overflow-hidden rounded-2xl"><Photo file="editorial-0.webp" alt="Illustrative battery showroom with automotive and backup batteries on display" className="aspect-[1.42] w-full object-cover" /><span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white"><Store size={17} className="text-yellow" /> Ponnani, Kerala</span></div>
          <div><SectionHeading label="About Us" title="Your Trusted Power Solutions Destination in Ponnani" /><p className="mt-5 max-w-lg text-base leading-7 text-steel">Shaji Battery House offers a range of vehicle batteries, tubular batteries, home UPS, online UPS and solar power systems (On-Grid with up to ₹78,000 subsidy &amp; Off-Grid) from leading brands, helping customers find suitable power solutions for vehicles, homes and businesses.</p><a href="#contact" className={`${yellow} mt-6`}>Contact Us <ArrowRight size={17} /></a></div>
        </div>
      </section>
      <section className="bg-navy py-14 lg:py-20">
        <div className={shell}>
          <SectionHeading label="Power Solutions" title="Power for the road, home and work" light />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map(({ icon: Icon, title, description, filter: next }, index) => <a key={title} href="#featured" onClick={() => selectFilter(next)} className="group relative isolate flex min-h-[280px] flex-col justify-end overflow-hidden rounded-xl bg-[#223452] p-5 text-white transition-colors hover:text-yellow lg:min-h-[330px] lg:p-6">
              <Photo file={`editorial-${index + 1}.webp`} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /><div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0c172a_0%,#0c172af5_26%,#0c172a00_100%)]" />
              <Icon size={23} className="mb-3 text-yellow" /><span className="flex items-center justify-between gap-2 font-display text-xl font-extrabold lg:text-2xl">{title}<ArrowUpRight size={19} className="shrink-0" /></span><span className="mt-2 text-sm leading-6 text-white">{description}</span>
            </a>)}
          </div>
        </div>
      </section>
      <section id="contact" className="bg-mist py-14 lg:py-20">
        <div className={shell}>
          <SectionHeading label="Contact & Location" title="Visit us in Ponnani" description="Tell us what you need to power. We’ll help you compare options and check what’s available." />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-[#dce2e9] bg-white">
              <div className="p-5 sm:p-7">
                <h3 className="text-2xl font-extrabold text-navy">Shaji Battery House</h3>
                <div className="mt-4 flex gap-3 text-sm leading-6 text-steel"><MapPin size={19} className="mt-0.5 shrink-0 text-navy" /><address className="not-italic">{address}</address></div>
                <div className="mt-1 flex gap-3 text-sm text-steel"><Phone size={18} className="mt-3.5 shrink-0 text-navy" /><div className="flex flex-wrap gap-x-5"><a href={tel} className="inline-flex min-h-11 items-center hover:underline">{phone}</a><a href="tel:+917602620010" className="inline-flex min-h-11 items-center hover:underline">{alternate}</a></div></div>
                <p className="text-sm text-steel"><strong className="text-navy">GSTIN:</strong> {gst}</p>
                <div className="mt-5 flex flex-wrap gap-2"><a href={tel} className={yellow}><Phone size={16} />Call Now</a><a href={whatsapp()} target="_blank" rel="noreferrer" className={outline}><MessageCircle size={16} />WhatsApp</a><a href={directions} target="_blank" rel="noreferrer" className={outline}><Navigation size={16} />Get Directions</a></div>
              </div>
              <iframe title="Google Maps — Shaji Battery House, Ponnani" src={`https://maps.google.com/maps?q=${place}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-64 w-full border-0 bg-[#dce4ed]" />
            </div>
            <form id="enquiry" onSubmit={handleEnquiry} className="scroll-mt-24 rounded-2xl border border-[#dce2e9] bg-white p-5 sm:p-7">
              <h3 className="text-2xl font-extrabold text-navy">Send an enquiry</h3>
              <p className="mt-2 text-sm leading-6 text-steel">Fill in your details to prepare a WhatsApp message. You can review and send it there.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-navy">Full Name<input name="name" autoComplete="name" required pattern={'.*\\S.*'} className={field} placeholder="Your name" /></label>
                <label className="block text-sm font-semibold text-navy">Phone Number<input name="phone" type="tel" autoComplete="tel" required pattern={'\\+?\\s*(?:[0-9]\\s*){7,15}'} className={field} placeholder="Your phone number" /></label>
                <label className="block text-sm font-semibold text-navy sm:col-span-2">Product Category<select value={formCategory} onChange={(e) => setFormCategory(e.target.value)} name="category" required className={field}><option value="" disabled>Select a category</option>{categories.map((category) => <option key={category.name}>{category.name}</option>)}<option>Not sure yet</option></select></label>
                <label className="block text-sm font-semibold text-navy sm:col-span-2">Message<textarea name="message" value={message} onChange={(e) => setMessage(e.target.value)} required rows={4} className={`${field} resize-y py-3`} placeholder="How can we help?" /></label>
              </div>
              <button type="submit" className={`${yellow} mt-5`}>Send Enquiry <ArrowRight size={16} /></button>
              {enquiryLink && <p role="status" className="mt-3 text-sm leading-6 text-steel">Your message is ready. <a href={enquiryLink} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold text-navy underline">Open WhatsApp to send it</a>.</p>}
            </form>
          </div>
        </div>
      </section>
    </main>
    <footer className="bg-navy pt-12 pb-20 text-white sm:pb-5">
      <div className={`${shell} grid gap-6 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1.1fr_0.75fr_1.3fr]`}>
        <div><Wordmark light /><p className="mt-4 max-w-60 text-sm leading-6 text-slate-200">Vehicle batteries and power backup solutions for homes and businesses in Ponnani.</p></div>
        <div><h2 className="mb-2 text-base font-extrabold">Quick Links</h2>{nav.map(([label, id]) => <a key={id} href={`#${id}`} className="flex min-h-11 w-fit items-center gap-1 text-sm text-slate-200 hover:text-yellow"><ChevronRight size={14} />{label}</a>)}</div>
        <div><h2 className="mb-2 text-base font-extrabold">Products</h2>{categories.map((category, index) => <a key={category.name} href="#featured" onClick={() => selectFilter(category.filter, index)} className="flex min-h-11 w-fit items-center text-sm text-slate-200 hover:text-yellow">{category.name}</a>)}</div>
        <div><h2 className="mb-2 text-base font-extrabold">Brands</h2>{brands.map((brand) => <p key={brand.name} className="py-2 text-sm text-slate-200">{brand.name}</p>)}</div>
        <div><h2 className="mb-3 text-base font-extrabold">Contact</h2><address className="text-sm leading-6 text-slate-200 not-italic">{address}</address><a className="flex min-h-11 w-fit items-center text-sm hover:text-yellow" href={tel}>{phone}</a><a className="flex min-h-11 w-fit items-center text-sm hover:text-yellow" href="tel:+917602620010">{alternate}</a><p className="mt-2 text-sm text-slate-200">GSTIN: {gst}</p></div>
      </div>
      <div className={`${shell} mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-sm text-slate-200`}>
        <p>© {year} Shaji Battery House. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <a href={directions} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-2 hover:text-yellow"><MapPin size={15} className="text-yellow" /> <span>Ponnani, Kerala</span></a>
          <a href={tel} className="flex min-h-11 items-center gap-2 hover:text-yellow"><Phone size={14} className="text-yellow" />{phone}</a>
        </div>
      </div>
    </footer>
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex gap-2 sm:right-6 sm:bottom-6">
      <a href={tel} aria-label="Call Shaji Battery House" className="grid size-12 place-items-center rounded-full bg-yellow text-navy shadow-lg sm:hidden"><Phone size={21} /></a>
      <a href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp" className="grid size-12 place-items-center rounded-full bg-[#117140] text-white shadow-lg transition-colors hover:bg-[#075930]"><MessageCircle size={23} /></a>
    </div>
  </MotionConfig>
}

import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Laptop, Sparkles,
  Smartphone, CarFront, House, BriefcaseBusiness, PackageCheck,
  Search, Truck, ShieldCheck, Handshake, Building2, Mail, Phone,
  MapPin, CheckCircle2, Boxes, Globe2
} from 'lucide-react'

const departments = [
  {
    number: '01', title: 'Technology & Computing', icon: Laptop,
    description: 'Tools and equipment that help people and organisations work, connect and create',
    examples: ['Laptops & desktop computers', 'Monitors and peripherals', 'Keyboards, mice & webcams', 'Networking equipment', 'Storage drives & accessories', 'Printers and consumables'],
    image: 'https://images.unsplash.com/photo-149 laptops?auto=format&fit=crop&w=1000&q=85'.replace('photo-149 laptops','photo-1498050108023-c5249f4df085'),
    imageAlt: 'Laptop and technology workspace',
  },
  {
    number: '02', title: 'Cosmetics & Personal Care', icon: Sparkles,
    description: 'Everyday personal-care essentials and beauty products sourced with care',
    examples: ['Skincare products', 'Body lotions & creams', 'Haircare products', 'Fragrances', 'Beauty tools & accessories', 'Personal hygiene essentials'],
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Skincare and personal care products',
  },
  {
    number: '03', title: 'Electronics & Accessories', icon: Smartphone,
    description: 'Connected devices and practical accessories for home, work and everyday life',
    examples: ['Smartphones & tablets', 'Headphones & earbuds', 'Bluetooth speakers', 'Smartwatches', 'Chargers, cables & power banks', 'TV and device accessories'],
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Modern electronics and devices',
  },
  {
    number: '04', title: 'Automotive & Accessories', icon: CarFront,
    description: 'Useful vehicle accessories, care products and practical motoring essentials',
    examples: ['Car-care & detailing products', 'Vehicle cleaning accessories', 'Floor mats & seat covers', 'Phone holders & car chargers', 'Vehicle organisers', 'Selected replacement accessories'],
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Modern vehicle',
  },
  {
    number: '05', title: 'Home & Living', icon: House,
    description: 'Functional products that make living spaces more organised and comfortable',
    examples: ['Kitchenware & utensils', 'Storage and organisation', 'Small household appliances', 'Lighting & décor', 'Cleaning equipment', 'Bedding and household accessories'],
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Contemporary home interior',
  },
  {
    number: '06', title: 'Office & Business Supplies', icon: BriefcaseBusiness,
    description: 'Workplace essentials for small businesses, professional teams and institutions',
    examples: ['Stationery & office consumables', 'Desks and office furniture', 'Paper & packaging supplies', 'Office electronics', 'Printing supplies', 'Workplace cleaning supplies'],
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Professional office workspace',
  },
]

const industries = [
  ['Small & medium businesses', 'Everyday products and operational supplies for growing businesses'],
  ['Corporate offices', 'Workplace equipment, electronics and recurring office requirements'],
  ['Retailers & resellers', 'Product sourcing support for businesses serving their own customers'],
  ['Schools & institutions', 'Practical supplies for learning, administration and facilities'],
  ['Households & individuals', 'Useful products for home, personal use and everyday needs'],
  ['Hospitality & accommodation', 'Selected products for guest spaces and day-to-day operations'],
]

const processSteps = [
  ['01', 'Tell us what you need', 'Share the product, specification, quantity and delivery location'],
  ['02', 'We source options', 'We identify suitable products and confirm availability with suppliers'],
  ['03', 'Receive a quotation', 'We provide a quotation with product details, pricing and lead time'],
  ['04', 'We coordinate supply', 'Once approved, we coordinate fulfilment and delivery arrangements'],
]

function Logo() {
  return <a href="#home" className="flex items-center gap-3" aria-label="TR Trading and Supply home">
    <span className="grid h-11 w-11 place-items-center border border-tr-gold/60 bg-tr-gold/10 font-serif text-xl font-bold text-tr-gold">TR</span>
    <span className="leading-tight"><span className="block text-[.72rem] font-extrabold tracking-[.18em] text-tr-white">TR TRADING</span><span className="mt-1 block text-[.62rem] tracking-[.24em] text-tr-muted">& SUPPLY</span></span>
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['What We Supply', '#departments'], ['Who We Serve', '#industries'], ['How It Works', '#process']]
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-tr-black/90 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
      <Logo />
      <nav className="hidden items-center gap-8 md:flex">{links.map(([label, href]) => <a key={label} href={href} className="nav-link text-sm text-tr-muted">{label}</a>)}</nav>
      <a href="#contact" className="hidden items-center gap-2 bg-tr-gold px-5 py-3 text-xs font-extrabold tracking-wide text-tr-black transition hover:bg-tr-gold-hover md:inline-flex">REQUEST A QUOTATION <ArrowUpRight size={15} /></a>
      <button onClick={() => setOpen(!open)} className="rounded border border-white/15 p-2 text-tr-white md:hidden" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav className="border-t border-white/10 px-5 py-4 md:hidden">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)} className="block border-b border-white/5 py-3 text-sm text-tr-muted">{label}</a>)}<a href="#contact" onClick={() => setOpen(false)} className="mt-4 flex items-center justify-center gap-2 bg-tr-gold px-4 py-3 text-xs font-bold text-tr-black">REQUEST A QUOTATION <ArrowUpRight size={15} /></a></nav>}
  </header>
}

function SectionHeading({ kicker, title, copy, centered = false }) {
  return <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl`}>
    <p className="section-kicker">{kicker}</p>
    <h2 className="mt-4 font-serif text-3xl leading-tight text-tr-white sm:text-4xl lg:text-5xl">{title}</h2>
    {copy && <p className="mt-5 max-w-xl text-sm leading-7 text-tr-muted sm:text-base">{copy}</p>}
  </div>
}

function Hero() {
  return <section id="home" className="relative isolate overflow-hidden">
    <div className="hero-grid absolute inset-0 -z-10" />
    <div className="absolute -right-40 top-8 -z-10 h-[520px] w-[520px] rounded-full bg-tr-gold/10 blur-[130px]" />
    <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-32 lg:pt-28">
      <div>
        <div className="mb-8 inline-flex items-center gap-3 border border-tr-gold/30 bg-tr-gold/5 px-4 py-2"><span className="h-1.5 w-1.5 rounded-full bg-tr-gold"/><span className="text-[.65rem] font-bold tracking-[.2em] text-tr-gold">A TR SOFTWARE SYSTEMS GROUP DIVISION</span></div>
        <h1 className="max-w-3xl font-serif text-5xl leading-[1.08] text-tr-white sm:text-6xl lg:text-[4.7rem]">Products for work, <span className="italic text-tr-gold">life</span> and everything in between.</h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-tr-muted">A sourcing and supply partner for technology, electronics, personal care, automotive, home and business essentials.</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#departments" className="inline-flex items-center justify-center gap-3 bg-tr-gold px-7 py-4 text-xs font-extrabold tracking-wide text-tr-black transition hover:bg-tr-gold-hover">EXPLORE OUR SUPPLY RANGE <ArrowRight size={16}/></a>
          <a href="#contact" className="inline-flex items-center justify-center gap-3 border border-white/20 px-7 py-4 text-xs font-bold tracking-wide text-tr-white transition hover:border-tr-gold hover:text-tr-gold">TALK TO OUR TEAM <ArrowUpRight size={16}/></a>
        </div>
        <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7 text-xs text-tr-muted"><span className="inline-flex items-center gap-2"><MapPin size={14} className="text-tr-gold"/> Johannesburg, South Africa</span><span className="inline-flex items-center gap-2"><PackageCheck size={14} className="text-tr-gold"/> Sourcing-led supply</span></div>
      </div>
      <div className="relative mx-auto w-full max-w-xl">
        <div className="absolute -inset-4 border border-tr-gold/20" />
        <div className="relative aspect-[4/5] overflow-hidden bg-tr-panel">
          <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=90" alt="Organised product distribution and supply warehouse" className="h-full w-full object-cover opacity-75" />
          <div className="image-overlay absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9"><p className="section-kicker">OUR COMMITMENT</p><p className="mt-3 max-w-sm font-serif text-3xl leading-tight text-white sm:text-4xl">We source. We supply. We deliver</p><div className="mt-6 gold-rule w-24"/><p className="mt-5 max-w-xs text-sm leading-6 text-white/70">Practical product sourcing, clear communication and dependable service</p></div>
          <div className="absolute right-5 top-5 border border-white/20 bg-tr-black/65 px-4 py-3 backdrop-blur"><p className="text-[.58rem] tracking-[.2em] text-tr-gold">SUPPLY RANGE</p><p className="mt-1 font-serif text-2xl text-white">06 <span className="font-sans text-xs text-tr-muted">departments</span></p></div>
        </div>
      </div>
    </div>
    <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[.6rem] font-bold tracking-[.2em] text-tr-muted lg:flex">SCROLL TO DISCOVER <ArrowDown size={14} className="text-tr-gold"/></a>
  </section>
}

function About() {
  const highlights = [
    [Search, 'Sourcing-led', 'We help identify products and supply options around your requirements'],
    [Handshake, 'Relationship-focused', 'We value clear communication and practical supplier relationships'],
    [ShieldCheck, 'Clarity at every step', 'Product details, quotations and lead times are confirmed before supply'],
  ]
  return <section id="about" className="border-y border-white/5 bg-tr-panel/55 py-24 lg:py-28">
    <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-[.9fr_1.1fr] lg:gap-24 lg:px-8">
      <div><SectionHeading kicker="About the division" title="A practical approach to product supply." copy="TR Trading & Supply is the trading and product-supply division of TR Software Systems Group (Pty) Ltd. We connect customers with products across everyday business and lifestyle categories."/><p className="mt-7 max-w-xl text-sm leading-7 text-tr-muted">Our approach is straightforward: understand what is needed, source suitable options, communicate the details and coordinate supply. We aim to make product sourcing simpler for individuals and organisations</p><a href="#contact" className="mt-9 inline-flex items-center gap-3 text-xs font-extrabold tracking-wide text-tr-gold hover:text-tr-white">START A CONVERSATION <ArrowUpRight size={16}/></a></div>
      <div className="grid gap-4 sm:grid-cols-1">{highlights.map(([Icon, title, copy], i) => <div key={title} className="flex gap-5 border border-white/10 bg-tr-black/50 p-6 sm:p-7"><div className="grid h-12 w-12 shrink-0 place-items-center border border-tr-gold/30 bg-tr-gold/5 text-tr-gold"><Icon size={21}/></div><div><p className="text-lg font-semibold text-tr-white">{title}</p><p className="mt-2 text-sm leading-6 text-tr-muted">{copy}</p></div><span className="ml-auto hidden font-serif text-2xl text-white/15 sm:block">0{i+1}</span></div>)}</div>
    </div>
  </section>
}

function Departments() {
  return <section id="departments" className="py-24 lg:py-28">
    <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><SectionHeading kicker="What we supply" title="Six departments. A broad range of essentials." copy="Explore our product categories. The examples below illustrate the types of products we aim to source and supply"/><p className="max-w-xs text-sm leading-6 text-tr-muted md:pb-1">Looking for something specific? Contact us with the product name, specification or a reference image</p></div>
      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{departments.map(({number,title,icon:Icon,description,examples,image,imageAlt}) => <article key={number} className="product-card group overflow-hidden border border-white/10 bg-tr-panel/70">
        <div className="relative h-56 overflow-hidden"><img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-90"/><div className="absolute inset-0 bg-gradient-to-t from-tr-panel to-transparent"/><span className="absolute left-5 top-5 border border-white/20 bg-tr-black/70 px-3 py-1.5 text-[.62rem] font-bold tracking-[.16em] text-tr-gold">DEPARTMENT {number}</span><div className="absolute bottom-4 left-5 grid h-11 w-11 place-items-center border border-tr-gold/50 bg-tr-black/80 text-tr-gold"><Icon size={20}/></div></div>
        <div className="p-6"><h3 className="font-serif text-2xl text-tr-white">{title}</h3><p className="mt-3 min-h-[3rem] text-sm leading-6 text-tr-muted">{description}</p><div className="my-5 gold-rule opacity-50"/><p className="text-[.62rem] font-extrabold tracking-[.18em] text-tr-gold">PRODUCT EXAMPLES</p><ul className="mt-4 grid gap-2.5">{examples.map(item=><li key={item} className="flex items-start gap-2.5 text-xs text-tr-muted"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-tr-gold"/>{item}</li>)}</ul><a href="#contact" className="mt-7 inline-flex items-center gap-2 text-xs font-extrabold tracking-wide text-tr-white transition group-hover:text-tr-gold">ENQUIRE ABOUT THIS DEPARTMENT <ArrowUpRight size={15}/></a></div>
      </article>)}</div>
      <p className="mt-7 text-xs leading-6 text-tr-muted">Product examples are illustrative only. They do not represent confirmed stock, current availability, supplier agreements or guaranteed delivery times. All products are subject to sourcing, specification and quotation confirmation</p>
    </div>
  </section>
}

function Industries() {
  return <section id="industries" className="border-y border-white/5 bg-tr-panel/55 py-24 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHeading kicker="Who we serve" title="Supporting people and organisations" copy="We work towards serving a range of customers with different product and supply requirements"/><div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">{industries.map(([title,copy],i)=><div key={title} className="group bg-tr-black p-7 transition hover:bg-tr-panel sm:p-8"><div className="flex items-center justify-between"><Building2 size={20} className="text-tr-gold"/><span className="font-serif text-xl text-white/20">0{i+1}</span></div><h3 className="mt-8 text-lg font-semibold text-tr-white">{title}</h3><p className="mt-3 text-sm leading-6 text-tr-muted">{copy}</p></div>)}</div></div></section>
}

function Process() {
  return <section id="process" className="py-24 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHeading kicker="How it works" title="From product request to supply" copy="A simple enquiry process designed to make expectations clear before an order is placed"/><div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">{processSteps.map(([number,title,copy],i)=><div key={number} className="relative border-t border-tr-gold/50 pt-6"><span className="font-serif text-4xl text-tr-gold/70">{number}</span><h3 className="mt-6 text-lg font-semibold text-tr-white">{title}</h3><p className="mt-3 text-sm leading-6 text-tr-muted">{copy}</p>{i!==3 && <ArrowRight className="absolute right-0 top-7 hidden text-white/20 xl:block" size={18}/>}</div>)}</div></div></section>
}

function Contact() {
  return <section id="contact" className="relative overflow-hidden border-t border-tr-gold/20 bg-tr-panel py-24 lg:py-28"><div className="absolute -right-20 -top-40 h-[500px] w-[500px] rounded-full bg-tr-gold/10 blur-[130px]"/><div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_.8fr] lg:items-center lg:px-8"><div><p className="section-kicker">Start a product enquiry</p><h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-tr-white sm:text-5xl lg:text-6xl">Tell us what you’re looking for</h2><p className="mt-6 max-w-xl text-sm leading-7 text-tr-muted">Send us a product enquiry and include any relevant specifications, quantity and delivery location. We’ll use that information to assess sourcing options and prepare a quotation</p><div className="mt-9 flex flex-wrap gap-4"><a href="mailto:YOUR_EMAIL@example.com?subject=Product%20supply%20enquiry" className="inline-flex items-center gap-3 bg-tr-gold px-7 py-4 text-xs font-extrabold tracking-wide text-tr-black transition hover:bg-tr-gold-hover">EMAIL A PRODUCT ENQUIRY <ArrowUpRight size={16}/></a><a href="https://wa.me/27XXXXXXXXX" className="inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-xs font-bold tracking-wide text-tr-white transition hover:border-tr-gold hover:text-tr-gold">WHATSAPP US <ArrowUpRight size={16}/></a></div></div>
      <div className="border border-white/10 bg-tr-black/65 p-7 sm:p-9"><p className="section-kicker">Contact details</p><h3 className="mt-3 font-serif text-2xl text-tr-white">TR Trading & Supply</h3><p className="mt-2 text-xs text-tr-muted">A division of TR Software Systems Group (Pty) Ltd</p><div className="my-7 gold-rule"/><div className="space-y-6"><div className="flex gap-4"><MapPin className="mt-0.5 text-tr-gold" size={19}/><div><p className="text-sm font-semibold text-tr-white">Location</p><p className="mt-1 text-sm text-tr-muted">Johannesburg, South Africa</p></div></div><div className="flex gap-4"><Mail className="mt-0.5 text-tr-gold" size={19}/><div><p className="text-sm font-semibold text-tr-white">Email</p><p className="mt-1 text-sm text-tr-muted">rakgoropothabang@gmail.com</p></div></div><div className="flex gap-4"><Phone className="mt-0.5 text-tr-gold" size={19}/><div><p className="text-sm font-semibold text-tr-white">Telephone / WhatsApp</p><p className="mt-1 text-sm text-tr-muted">070 762 083</p></div></div></div><div className="mt-8 border border-tr-gold/20 bg-tr-gold/5 p-4"><p className="text-xs leading-6 text-tr-muted"><span className="font-bold text-tr-gold">Quotation note:</span> All enquiries are subject to product specification, supplier availability, pricing confirmation and agreed delivery arrangements.</p></div></div>
    </div></section>
}

function Footer() {
  return <footer className="border-t border-white/10 bg-tr-black"><div className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><div className="flex flex-col justify-between gap-10 md:flex-row md:items-start"><div><Logo/><p className="mt-5 max-w-sm text-xs leading-6 text-tr-muted">Product sourcing and supply across technology, electronics, personal care, automotive, home and business essentials</p></div><div className="grid grid-cols-2 gap-x-14 gap-y-8 text-xs"><div><p className="mb-4 font-bold tracking-[.16em] text-tr-gold">EXPLORE</p><div className="grid gap-3 text-tr-muted"><a className="nav-link" href="#about">About us</a><a className="nav-link" href="#departments">Supply departments</a><a className="nav-link" href="#industries">Who we serve</a></div></div><div><p className="mb-4 font-bold tracking-[.16em] text-tr-gold">GET IN TOUCH</p><div className="grid gap-3 text-tr-muted"><a className="nav-link" href="#contact">Product enquiries</a><a className="nav-link" href="mailto:YOUR_EMAIL@example.com">Email us</a><span>Johannesburg, South Africa</span></div></div></div></div><div className="my-9 gold-rule opacity-30"/><div className="flex flex-col justify-between gap-3 text-[.65rem] text-tr-muted sm:flex-row"><p>© {new Date().getFullYear()} TR Trading & Supply. All rights reserved.</p><p>TR Trading & Supply is a division of TR Software Systems Group (Pty) Ltd.</p></div></div></footer>
}

export default function App() {
  return <><Header/><main><Hero/><About/><Departments/><Industries/><Process/><Contact/></main><Footer/></>
}

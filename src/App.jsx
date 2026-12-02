import { useEffect, useMemo, useState } from 'react';
import logo from './assets/logo.png';
import {
  CONTACT, waLink, inr, COMMON_INCLUDES, PACKAGES, SETUP, ADDON, WHICH, TIMELINE, PAYMENTS,
  MGMT, SEO, SOCIAL, BUNDLE, MONTHLY_OPTIONS, HOW, WHY, GLOSSARY, TERMS,
} from './data.js';

const NAV = [
  ['packages', 'Packages'],
  ['process', 'How It Works'],
  ['monthly', 'Monthly Plans'],
  ['bundle', 'Bundle'],
  ['quote', 'Get a Quote'],
  ['faq', 'Glossary & Terms'],
];

/* ── small building blocks ─────────────────────────────────── */
function Icon({ s }) {
  if (s === 'n')
    return (<svg className="ic" viewBox="0 0 20 20" aria-label="Not included"><circle cx="10" cy="10" r="10" fill="#303841" /><path d="M6.6 6.6l6.8 6.8M13.4 6.6l-6.8 6.8" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" /></svg>);
  if (s === 'a')
    return (<svg className="ic" viewBox="0 0 20 20" aria-label="Add-on available"><circle cx="10" cy="10" r="10" fill="#FDB827" /><path d="M10 5.5v9M5.5 10h9" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" /></svg>);
  return (<svg className="ic" viewBox="0 0 20 20" aria-label="Included"><circle cx="10" cy="10" r="10" fill="#FDB827" /><path d="M5.5 10.3l3 3 6-6.3" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>);
}

const Price = ({ value, per, big }) => (
  <div className={'price' + (big ? ' big' : '')}>
    <span className="r">₹</span>{Number(value).toLocaleString('en-IN')}
    {per && <span className="per">/ {per}</span>}
  </div>
);

const Ticks = ({ items, s = 'y' }) => (
  <ul className="feat">{items.map((t) => <li key={t} className={s === 'n' ? 'off' : ''}><Icon s={s} />{t}</li>)}</ul>
);

const Dots = ({ items }) => <ul className="dots">{items.map((t) => <li key={t}>{t}</li>)}</ul>;

const KV = ({ rows }) => (
  <dl className="kv">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
);

function Section({ id, title, sub, children, tint }) {
  return (
    <section id={id} className={'section' + (tint ? ' tint' : '')}>
      <div className="wrap">
        {title && <h2 className="h2">{title}</h2>}
        {sub && <p className="sub">{sub}</p>}
        {children}
      </div>
    </section>
  );
}

function QtyTable({ head, rows }) {
  return (
    <div className="tbl-wrap">
      <table className="tbl">
        <thead><tr><th>{head}</th><th className="c">Quantity</th></tr></thead>
        <tbody>
          {rows.map(([t, d, q]) => (
            <tr key={t}><td>{t}{d && <span className="muted"> ({d})</span>}</td><td className="c b">{q}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Accordion({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="acc">
      {items.map(([q, a], i) => (
        <div key={q} className={'acc-item' + (open === i ? ' open' : '')}>
          <button className="acc-q" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            <span>{q}</span><span className="acc-sign">{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <div className="acc-a">{a}</div>}
        </div>
      ))}
    </div>
  );
}

/* ── page sections ─────────────────────────────────────────── */
function Header() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={'top' + (scrolled ? ' scrolled' : '')}>
      <div className="wrap top-in">
        <a href="#home" className="brand" aria-label="Aragon Creation home"><img src={logo} alt="Aragon Creation" /></a>
        <nav className={'nav' + (menu ? ' show' : '')}>
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
          <a className="nav-dl" href={CONTACT.brochure} download>Brochure (PDF)</a>
          <a className="btn btn-sm" href={waLink('Hi Anmol, I have a question about your website packages.')} target="_blank" rel="noreferrer">WhatsApp Us</a>
        </nav>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? '✕' : '☰'}</button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-in">
        <p className="eyebrow">{CONTACT.tagline}</p>
        <h1>Websites, SEO &amp; Social Media<br /><span>that grow your business</span></h1>
        <p className="hero-p">Custom-designed websites built by a software developer and UI/UX designer, with clear, honest pricing and simple monthly plans to help you grow.</p>
        <div className="hero-cta">
          <a href="#packages" className="btn">View Packages</a>
          <a href="#quote" className="btn btn-ghost">Build Your Quote</a>
          <a className="btn btn-ghost" href={CONTACT.brochure} download>Download Brochure (PDF)</a>
        </div>
        <p className="hero-by">Designed &amp; built by {CONTACT.name} · <a href={CONTACT.portfolio} target="_blank" rel="noreferrer">View my portfolio →</a></p>
        <div className="hero-stats">
          <div><b>{inr(14999)}</b><span>Websites from</span></div>
          <div><b>{inr(5000)}/mo</b><span>SEO &amp; Management from</span></div>
          <div><b>100%</b><span>Custom design</span></div>
        </div>
      </div>
    </section>
  );
}

function Packages() {
  return (
    <Section id="packages" title="Website Packages" sub="One-time price for design & development. Pick the package that fits your business today – you can upgrade anytime.">
      <div className="incl">
        <div className="incl-t">Every package includes</div>
        <div className="incl-l">{COMMON_INCLUDES.map((t) => <span key={t}><Icon />{t}</span>)}</div>
      </div>

      <div className="cards">
        {PACKAGES.map((p, i) => (
          <article key={p.id} className={`card k${i + 1}` + (p.popular ? ' pop' : '')}>
            {p.popular && <div className="badge">Most Popular</div>}
            <h3>{p.name}</h3>
            <p className="best">{p.best}</p>
            <Price value={p.price} />
            <div className="onetime">One-time payment</div>
            <ul className="feat">
              {p.features.map((f) => <li key={f.t} className={f.s === 'n' ? 'off' : ''}><Icon s={f.s} />{f.t}</li>)}
            </ul>
            <KV rows={p.meta} />
            <a className={'btn btn-block' + (p.popular ? '' : ' btn-outline')} href={waLink(`Hi Anmol, I'm interested in the ${p.name} website package (${inr(p.price)}).`)} target="_blank" rel="noreferrer">Choose {p.name.split(' ')[0]}</a>
          </article>
        ))}
      </div>
      <p className="legend">*Add-on available</p>

      <div className="two">
        <div className="panel">
          <div className="rows-hd"><h3>One-Time Setup Costs*</h3><b>≈ {inr(SETUP.total)}</b></div>
          {SETUP.items.map(([t, v]) => <div key={t} className="row o"><span>{t}</span><b>{inr(v)}</b></div>)}
          <p className="note">{SETUP.note}</p>
        </div>
        <div className="panel">
          <div className="rows-hd"><h3>Add-On</h3></div>
          <div className="row"><span>{ADDON.name} ({ADDON.detail}) <span className="pill">FREE with Elite</span></span><b>{inr(ADDON.price)}</b></div>
          <div className="pnote">
            <div className="pnote-t">Need something different?</div>
            <p>Every business is unique. Tell us what you need and we’ll suggest the right package and send you a <b>personalized quote</b>.</p>
            <a className="btn btn-sm" href={waLink('Hi Anmol, I need a personalized website quote.')} target="_blank" rel="noreferrer">WhatsApp {CONTACT.phone}</a>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Process() {
  return (
    <Section id="process" title="From Idea to Launch" sub="Timeline shown for Pro (E-Commerce) – Portfolio is faster, Elite takes 4–6 weeks" tint>
      <div className="flow f5">
        {TIMELINE.map((s, i) => (
          <div key={s.n} className="step"><div className="sn">{i + 1} · {s.n}</div><div className="sd">{s.d}</div><p>{s.p}</p></div>
        ))}
      </div>
      <p className="note">After launch: 30 days of free support for bug fixes and minor corrections (60 days for Elite).</p>

      <div className="two mt">
        <div>
          <h3 className="h3">Payment Milestones</h3>
          <p className="sub sm">Website packages – setup costs are paid separately at the time of purchase</p>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Milestone</th><th className="c">%</th><th className="r">Portfolio</th><th className="r">Pro</th><th className="r">Elite</th></tr></thead>
              <tbody>
                {PAYMENTS.map(([m, pc, a, b, c]) => (
                  <tr key={m} className={m === 'Total' ? 'tot' : ''}><td className="b">{m}</td><td className="c">{pc}</td><td className="r">{inr(a)}</td><td className="r">{inr(b)}</td><td className="r">{inr(c)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <h3 className="h3">Which Package Is Right for You?</h3>
          <ol className="steps">{WHICH.map(([n, t]) => <li key={n}><b>{n}</b> → {t}</li>)}</ol>
          <h3 className="h3 mt-s">How It Works</h3>
          <ol className="steps">{HOW.map((t) => <li key={t}>{t}</li>)}</ol>
        </div>
      </div>
    </Section>
  );
}

function Monthly() {
  const [tab, setTab] = useState('seo');
  const tabs = [['mgmt', 'Website Management', MGMT.price], ['seo', 'SEO', SEO.price], ['social', 'Social Media', SOCIAL.price]];
  return (
    <Section id="monthly" title="Monthly Growth Plans" sub="Keep your website secure, get found on Google and stay active on social media – with clear monthly deliverables.">
      <div className="tabs" role="tablist">
        {tabs.map(([id, label, price]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={'tab' + (tab === id ? ' on' : '')} onClick={() => setTab(id)}>
            <span>{label}</span><small>{inr(price)} / month</small>
          </button>
        ))}
      </div>

      {tab === 'mgmt' && (
        <div className="svc">
          <div className="hero2 rev">
            <div className="pricebox">
              <div className="lbl">Website Management</div>
              <Price value={MGMT.price} per="month" />
              <div className="onetime">{MGMT.yearly}</div>
              <KV rows={MGMT.kv} />
            </div>
            <div className="panel w">
              <h3 className="u">What’s Included</h3>
              <div className="grid2"><Ticks items={MGMT.includes.slice(0, 5)} /><Ticks items={MGMT.includes.slice(5)} /></div>
              <p className="note muted">{MGMT.note}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'seo' && (
        <div className="svc">
          <h3 className="h3">SEO – Get Found on Google</h3>
          <p className="sub sm">Clear monthly work, real numbers and a report you can actually read</p>
          <div className="hero2">
            <div>
              <p className="lead">{SEO.lead}</p>
              <QtyTable head="Every Month You Get" rows={SEO.monthly} />
            </div>
            <div className="pricebox">
              <div className="lbl">SEO Plan</div>
              <Price value={SEO.price} per="month" />
              <KV rows={SEO.kv} />
              <p className="note muted">Works on any website – including sites not built by us.</p>
            </div>
          </div>
          <h3 className="h3 mt">Included in Your First Month <span className="or">– at no extra cost</span></h3>
          <div className="grid3"><Ticks items={SEO.firstMonth.slice(0, 2)} /><Ticks items={SEO.firstMonth.slice(2, 4)} /><Ticks items={SEO.firstMonth.slice(4)} /></div>
          <h3 className="h3 mt">How Your Rankings Grow</h3>
          <div className="grid3">
            {SEO.phases.map((p) => (
              <div key={p.m} className="phase"><div className="pn">{p.m}</div><div className="pt">{p.t}</div><Dots items={p.l} /></div>
            ))}
          </div>
          <h3 className="h3 mt">Your Monthly Report Shows</h3>
          <div className="chips">{SEO.report.map((t) => <span key={t}>{t}</span>)}</div>
          <div className="panel w mt"><h3 className="u">An Honest Note on SEO</h3><p>{SEO.honest}</p></div>
        </div>
      )}

      {tab === 'social' && (
        <div className="svc">
          <h3 className="h3">Social Media Marketing &amp; Content Creation</h3>
          <p className="sub sm">Custom-designed creatives that make your brand look premium and keep customers coming back</p>
          <div className="hero2">
            <div>
              <p className="lead">{SOCIAL.lead}</p>
              <QtyTable head="Every Month You Get" rows={SOCIAL.monthly} />
            </div>
            <div className="pricebox">
              <div className="lbl">Social Media Plan</div>
              <Price value={SOCIAL.price} per="month" />
              <KV rows={SOCIAL.kv} />
            </div>
          </div>
          <h3 className="h3 mt">Your Monthly Content Mix</h3>
          <div className="grid4">
            {SOCIAL.mix.map(([pc, t, d]) => <div key={t} className="mix"><div className="pc">{pc}</div><div className="pt">{t}</div><p>{d}</p></div>)}
          </div>
          <h3 className="h3 mt">How Each Month Runs</h3>
          <div className="flow f4">
            {SOCIAL.flow.map(([n, p], i) => <div key={n} className="step"><div className="sn">{i + 1} · {n}</div><p>{p}</p></div>)}
          </div>
          <div className="grid2 mt">
            <div className="panel line"><h3 className="u">Not Included</h3><Dots items={SOCIAL.notIncluded} /></div>
            <div className="panel line"><h3 className="u">What We Need from You</h3><Dots items={SOCIAL.needFromYou} /></div>
          </div>
        </div>
      )}
    </Section>
  );
}

function Bundle() {
  const save = BUNDLE.separate - BUNDLE.price;
  return (
    <Section id="bundle" title="Growth Bundle" sub="Website Management + SEO + Social Media in one monthly plan" tint>
      <div className="bundle">
        <div className="badge">Best Value</div>
        <div>
          <div className="lbl">Complete Growth Bundle</div>
          <Price value={BUNDLE.price} per="month" big />
          <div className="old">{inr(BUNDLE.separate)} / month when taken separately</div>
          <div className="save">You save {inr(save)} every month ({inr(save * 12)} a year)</div>
          <Ticks items={BUNDLE.perks} />
          <p className="note">{BUNDLE.note}</p>
          <a className="btn" href={waLink(`Hi Anmol, I'm interested in the Growth Bundle (${inr(BUNDLE.price)}/month).`)} target="_blank" rel="noreferrer">Start the Growth Bundle</a>
        </div>
        <div className="plus3">
          {BUNDLE.items.map(([n, d, p]) => <div key={n} className="it"><span><b>{n}</b><small>{d}</small></span><span className="p">{inr(p)}</span></div>)}
          <div className="it dark"><b>Bundle Price</b><span className="p">{inr(BUNDLE.price)} / month</span></div>
        </div>
      </div>
    </Section>
  );
}

function QuoteBuilder() {
  const [pkg, setPkg] = useState('pro');
  const [brand, setBrand] = useState(false);
  const [monthly, setMonthly] = useState({ mgmt: false, seo: false, social: false });

  const p = PACKAGES.find((x) => x.id === pkg);
  const brandIncluded = p?.brandIncluded;
  const picked = MONTHLY_OPTIONS.filter((o) => monthly[o.id]);
  const isBundle = picked.length === MONTHLY_OPTIONS.length;

  const { oneTime, perMonth } = useMemo(() => {
    const ot = (p ? p.price : 0) + (brand && !brandIncluded ? ADDON.price : 0);
    const pm = isBundle ? BUNDLE.price : picked.reduce((s, o) => s + o.price, 0);
    return { oneTime: ot, perMonth: pm };
  }, [p, brand, brandIncluded, picked, isBundle]);

  const message = [
    'Hi Anmol, I would like a quote from Aragon Creation:',
    p ? `• Website: ${p.name} – ${inr(p.price)}` : '• Website: not needed right now',
    brand ? `• ${ADDON.name}${brandIncluded ? ' (included with Elite)' : ` – ${inr(ADDON.price)}`}` : null,
    picked.length ? `• Monthly: ${isBundle ? 'Growth Bundle (all three)' : picked.map((o) => o.name).join(', ')}` : null,
    `Estimate: ${inr(oneTime)} one-time${perMonth ? ` + ${inr(perMonth)}/month` : ''}${p ? ' (+ setup costs)' : ''}`,
  ].filter(Boolean).join('\n');

  return (
    <Section id="quote" title="Build Your Quote" sub="Pick what you need and send it to us on WhatsApp – we’ll reply with a personalized quote.">
      <div className="qb">
        <div className="qb-form">
          <h3 className="h3">1. Website package</h3>
          <div className="opts">
            {PACKAGES.map((x) => (
              <label key={x.id} className={'opt' + (pkg === x.id ? ' on' : '')}>
                <input type="radio" name="pkg" checked={pkg === x.id} onChange={() => setPkg(x.id)} />
                <span>{x.name}</span><b>{inr(x.price)}</b>
              </label>
            ))}
            <label className={'opt' + (pkg === null ? ' on' : '')}>
              <input type="radio" name="pkg" checked={pkg === null} onChange={() => setPkg(null)} />
              <span>I already have a website</span><b>—</b>
            </label>
          </div>

          <h3 className="h3 mt-s">2. Add-on</h3>
          <label className={'opt' + (brand ? ' on' : '')}>
            <input type="checkbox" checked={brand} onChange={(e) => setBrand(e.target.checked)} />
            <span>{ADDON.name}</span><b>{brandIncluded ? 'Free with Elite' : inr(ADDON.price)}</b>
          </label>

          <h3 className="h3 mt-s">3. Monthly plans</h3>
          <div className="opts">
            {MONTHLY_OPTIONS.map((o) => (
              <label key={o.id} className={'opt' + (monthly[o.id] ? ' on' : '')}>
                <input type="checkbox" checked={monthly[o.id]} onChange={(e) => setMonthly({ ...monthly, [o.id]: e.target.checked })} />
                <span>{o.name}</span><b>{inr(o.price)}/mo</b>
              </label>
            ))}
          </div>
          {!isBundle && picked.length > 0 && <p className="note">Tip: pick all three monthly plans to get the Growth Bundle price of {inr(BUNDLE.price)}/month.</p>}
        </div>

        <aside className="qb-sum">
          <div className="lbl">Your estimate</div>
          <div className="sum-row"><span>One-time</span><b>{inr(oneTime)}</b></div>
          <div className="sum-row"><span>Monthly</span><b>{perMonth ? `${inr(perMonth)} / month` : '—'}</b></div>
          {isBundle && <div className="pill dark-pill">Growth Bundle applied – you save {inr(BUNDLE.separate - BUNDLE.price)}/month</div>}
          {p && <p className="note light">+ one-time setup costs (≈ {inr(SETUP.total)}*) for hosting, plugins & payment gateway.</p>}
          <a className="btn btn-block" href={waLink(message)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
          <a className="mail" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Website quote request')}&body=${encodeURIComponent(message)}`}>or email {CONTACT.email}</a>
        </aside>
      </div>
    </Section>
  );
}

function Why() {
  return (
    <Section id="why" title="Why Choose Us?" sub="We provide more than just a website – we create a scalable, high-performance online business for you!" tint>
      <div className="why">
        {WHY.map(([t, d]) => <div key={t} className="why-it"><Icon /><div><b>{t}</b><p>{d}</p></div></div>)}
      </div>
      <div className="why-pf">
        <span>Want to see the designer behind the work?</span>
        <a className="btn btn-sm" href={CONTACT.portfolio} target="_blank" rel="noreferrer">View {CONTACT.name}’s Portfolio →</a>
      </div>
    </Section>
  );
}

function Faq() {
  const [tab, setTab] = useState('Website');
  return (
    <Section id="faq" title="Glossary & Terms" sub="Plain-English explanations of every term on this page, and our terms of service.">
      <div className="two top-align">
        <div>
          <div className="tabs sm">
            {Object.keys(GLOSSARY).map((k) => <button key={k} className={'tab' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}><span>{k}</span></button>)}
          </div>
          <Accordion key={tab} items={GLOSSARY[tab]} />
        </div>
        <div>
          <h3 className="h3">Terms &amp; Conditions</h3>
          <Accordion items={TERMS} />
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap cta">
        <div>
          <h2>Ready to Start? Here’s What to Do Next</h2>
          <ol className="steps light">
            <li>Pick your website package and any monthly services you’d like.</li>
            <li>Message us on WhatsApp or email with your choice and any questions.</li>
            <li>We confirm the details, you pay the advance, and we get started.</li>
          </ol>
        </div>
        <div className="cta-r">
          <div className="muted-l">Have a question? Just ask.</div>
          <div className="who">{CONTACT.name} – {CONTACT.company}</div>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <div>{CONTACT.phone}</div>
          <div className="cta-btns">
            <a className="btn" href={waLink('Hi Anmol, I have a question about your services.')} target="_blank" rel="noreferrer">Chat on WhatsApp →</a>
            <a className="btn btn-light" href={CONTACT.brochure} download>Download Brochure</a>
          </div>
          <a className="pf" href={CONTACT.portfolio} target="_blank" rel="noreferrer">See {CONTACT.name.split(' ')[0]}’s design portfolio →</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <img src={logo} alt="Aragon Creation" />
        <div className="foot-links">
          <a href={CONTACT.portfolio} target="_blank" rel="noreferrer">Portfolio</a>
          <a href={CONTACT.brochure} download>Brochure (PDF)</a>
          <a href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <div>© {new Date().getFullYear()} {CONTACT.company} · {CONTACT.name}, {CONTACT.role}</div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Packages />
        <Process />
        <Monthly />
        <Bundle />
        <QuoteBuilder />
        <Why />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <a className="float-wa" href={waLink('Hi Anmol, I have a question.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 6.5a1.5 1.5 0 1 0 0-.01zm5 0a1.5 1.5 0 1 0 0-.01zm5 0a1.5 1.5 0 1 0 0-.01z" /></svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}

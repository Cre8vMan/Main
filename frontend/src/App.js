import React, { useEffect, useState } from 'react';
import './App.css';
import {
  Heart, Music, HandHeart, BookOpen, Users, Sprout,
  ShieldCheck, Sparkles, Menu, X, PlayCircle, Gift,
  ShoppingBag, ArrowRight, CheckCircle2,
  HeartHandshake, ShoppingBasket, GraduationCap, Star, Home, Leaf,
  Instagram, Facebook, Compass, Target, CalendarDays
} from 'lucide-react';

const LOGO_URL =
  'https://customer-assets.emergentagent.com/job_pe-church-onepager/artifacts/9pjhyoxc_PEC%20Logo%202.jpeg';

const navLinks = [
  { label: 'About', href: '#why' },
  { label: 'Live', href: '#services' },
  { label: 'Community', href: '#community' },
  { label: 'Join', href: '#join' },
  { label: 'Give', href: '#give' },
  { label: 'Shop', href: '#shop' },
];

const stats = [
  { number: '60%+', label: 'Growth in Christian music streaming over the last 5 years' },
  { number: '10K+', label: 'People reached through our music streaming' },
  { number: '70%', label: 'First-time visitors check a church website before attending' },
];

const pillars = [
  { name: 'Kindness', icon: Heart, body: 'Lead with compassion and respect. Kindness is the simplest and most powerful expression of positive energy.' },
  { name: 'Service', icon: HandHeart, body: 'Transform positive energy into action. Service is one of the highest forms of spiritual practice.' },
  { name: 'Wisdom', icon: BookOpen, body: 'Commit to lifelong learning from all traditions. Stay curious, teachable, and open to growth.' },
  { name: 'Gratitude', icon: Sparkles, body: 'Recognize blessings and opportunities, especially in hard seasons. Gratitude shifts everything.' },
  { name: 'Integrity', icon: ShieldCheck, body: 'Align your actions with your values. Always. Leaders serve first and lead second.' },
  { name: 'Community', icon: Users, body: 'Support and uplift one another as The Beat. Make your energy the uplifting kind.' },
  { name: 'Growth', icon: Sprout, body: 'Pursue continual personal and spiritual development. Stay open to grow.' },
];

const services = [
  ['Saturday', '6:00 AM', 'Music stream begins: all genres, all energy'],
  ['Saturday', '1:00 PM', 'LIVE SERVICE: online every week, in-person every 3rd Saturday'],
  ['Saturday', '2:00 PM', 'Music stream resumes through midnight'],
  ['Sunday', '6:00 AM', 'Saturday stream rebroadcast begins'],
  ['Sunday', '1:00 PM', 'Saturday service replay: same energy, second chance'],
  ['Sunday', '2:00 PM', 'Music stream continues through midnight'],
];

const joinSteps = [
  ['01', 'Fill out the form', 'Name, email, and where you are coming from.'],
  ['02', 'Get the eBook instantly', 'Positive Energy: A Spiritual Guide for All People.'],
  ['03', 'Set up a contribution', 'Optional giving through Stripe, any amount.'],
  ['04', 'Unlock the course library', '$20+/month unlocks the full 43-module spiritual course.'],
  ['05', 'Welcome message arrives', 'The AI Community Leader reaches out instantly.'],
  ['06', 'Join a Listening Circle', 'Meet The Beat, your online spiritual community.'],
];

const tiers = [
  {
    name: 'The Beat Member',
    price: 'Free',
    badge: '',
    featured: false,
    features: [
      'Positive Energy eBook',
      'All Saturday live services',
      'Weekend music stream',
      'One free course preview lesson',
      'Welcome into The Beat',
    ],
  },
  {
    name: 'Beat Member +',
    price: '$20+/mo',
    badge: 'Most Popular',
    featured: true,
    features: [
      'Everything in Free',
      'Full 43-module course library',
      'Guided cohort priority',
      'Weekly spiritual practices',
      'Direct community access',
    ],
  },
  {
    name: 'Guided Cohort',
    price: '$79/qtr',
    badge: 'Deep Dive',
    featured: false,
    features: [
      'Everything in Beat Member +',
      'Quarterly guided small group',
      'Facilitator-led sessions',
      'Chapter deep-dives',
      'Optional upgrade path',
    ],
  },
];

const GIVE_AMOUNTS = ['$5', '$10', '$20', '$50', 'Other'];

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/pechurch100',
    icon: Instagram,
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@pechurch100',
    icon: null, // custom SVG below
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1Dznek23p9/?mibextid=wwXIfr',
    icon: Facebook,
  },
];

const productsServices = [
  {
    name: 'Faith-Based Counseling',
    price: '$250 – $5,000',
    icon: HeartHandshake,
    description:
      'Individual, couples, family, grief, stress, and spiritual counseling rooted in healing, restoration, and practical life guidance.',
  },
  {
    name: 'PE Retreats',
    price: '$350 – $2,500',
    icon: Compass,
    description:
      'Weekend or multi-day retreats focused on renewal, prayer, music healing, meditation, worship, rest, and personal breakthrough.',
  },
  {
    name: 'Music Healing Sessions',
    price: '$75 – $750',
    icon: Music,
    description:
      'Live music, sound therapy, worship, guided reflection, and positive energy sessions designed to help people release stress and reconnect spiritually.',
  },
  {
    name: 'Life Coaching & Spiritual Mentorship',
    price: '$150 – $3,000',
    icon: Target,
    description:
      'One-on-one guidance for purpose, discipline, faith, emotional growth, relationships, and rebuilding life direction.',
  },
  {
    name: 'Workshops & Classes',
    price: '$25 – $500',
    icon: BookOpen,
    description:
      'Classes on marriage, parenting, financial stewardship, emotional wellness, forgiveness, leadership, prayer, and personal development.',
  },
  {
    name: 'Prayer & Intercession Services',
    price: 'Free – $200',
    icon: Sparkles,
    description:
      'Scheduled prayer calls, private prayer appointments, healing prayer, group intercession, and emergency spiritual support.',
  },
  {
    name: 'Youth & Family Programs',
    price: 'Free – $300',
    icon: Users,
    description:
      'Programs for children, teens, young adults, and families centered around character, creativity, faith, confidence, and community.',
  },
  {
    name: 'Community Outreach Services',
    price: 'Free / Donation-Based',
    icon: Heart,
    description:
      'Food drives, clothing drives, resource assistance, mentoring, volunteer programs, and support for families in need.',
  },
  {
    name: 'PE Church Merchandise',
    price: '$15 – $150',
    icon: ShoppingBag,
    description:
      'Branded apparel, devotionals, journals, candles, music, bracelets, books, and faith-based lifestyle products.',
  },
  {
    name: 'Events & Experiences',
    price: '$25 – $500',
    icon: CalendarDays,
    description:
      'Worship nights, healing nights, conferences, brunches, family days, concerts, speaker events, and community gatherings.',
  },
];

const communityServices = [
  { name: 'Counseling', detail: 'Marriage · Personal · Drug Addiction', icon: HeartHandshake },
  { name: 'Weddings', detail: 'Faith-centered ceremonies for all', icon: Heart },
  { name: 'Community Food Pantry', detail: 'Feeding families in need', icon: ShoppingBasket },
  { name: 'After-School Tutoring', detail: 'Academic support for youth', icon: GraduationCap },
  { name: 'Youth Mentorship', detail: 'Guiding the next generation', icon: Star },
  { name: 'Grief Support Circle', detail: 'Walk through loss together', icon: HandHeart },
  { name: 'Prayer & Encouragement', detail: 'Lifting you in every season', icon: Sparkles },
  { name: 'Songwriting for Healing', detail: 'Workshops using music to heal', icon: Music },
  { name: 'Home Visit Ministry', detail: 'Meeting people where they are', icon: Home },
  { name: 'Community Garden', detail: 'Growing together, nourishing all', icon: Leaf },
];

/* ─── TikTok Icon ─── */
function TikTokIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.73a4.85 4.85 0 0 1-1.01-.04z" />
    </svg>
  );
}

/* ─── Header ─── */
function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-shell" data-testid="main-nav">
      <a className="brand" href="#hero" aria-label="Positive Energy Church home" data-testid="nav-brand">
        <img src={LOGO_URL} alt="Positive Energy Church" className="nav-logo" />
        <span>PE Church</span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} data-testid={`nav-link-${link.label.toLowerCase()}`}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="nav-cta" href="#join" data-testid="nav-join-cta">
        Join The Beat
      </a>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        data-testid="mobile-menu-toggle"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <div className="mobile-menu" data-testid="mobile-menu">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              data-testid={`mobile-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </a>
          ))}
          <a
            className="mobile-cta"
            href="#join"
            onClick={() => setOpen(false)}
            data-testid="mobile-join-cta"
          >
            Join The Beat
          </a>
        </div>
      )}
    </header>
  );
}

/* ─── App ─── */
function App() {
  const [joined, setJoined] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState('$10');

  /* Scroll-reveal */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const submitJoin = (e) => {
    e.preventDefault();
    setJoined(true);
  };

  return (
    <>
      <Header />
      <main>

        {/* ── Hero ── */}
        <section id="hero" className="hero section-pad" data-testid="hero-section">
          <div className="hero-watermark" aria-hidden="true">
            <img src={LOGO_URL} alt="" className="watermark-img" />
          </div>
          <div className="hero-glow" />
          <div className="container hero-inner">
            <img src={LOGO_URL} alt="Positive Energy Church Logo" className="hero-logo" />
            <p className="eyebrow">High Spirits. Deep Roots. Total Love.</p>
            <h1>Positive <span>Energy</span> Church</h1>
            <p className="hero-copy">
              A music-first spiritual community, open to seekers, believers, and skeptics.
              No doctrine required. Just positive energy, good music, and radical kindness.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#join" data-testid="hero-join-cta">
                Join The Beat: Free <ArrowRight size={18} />
              </a>
              <a className="btn secondary" href="#services" data-testid="hero-watch-cta">
                Watch Live <PlayCircle size={18} />
              </a>
            </div>
            <p className="service-line">
              Every Saturday 1:00 PM &middot; Online &amp; In-Person every 3rd Saturday &middot; positiveenergychurch.com
            </p>
          </div>
        </section>

        {/* ── Stats ── */}
        <section id="stats" className="stats-strip" data-testid="stats-section">
          <div className="container stats-grid">
            {stats.map((stat) => (
              <div
                className="stat-card reveal"
                key={stat.number}
                data-testid={`stat-card-${stat.number.replace(/[^a-z0-9]/gi, '')}`}
              >
                <strong>{stat.number}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Why PE Church ── */}
        <section id="why" className="section-pad why-section" data-testid="why-section">
          <div className="container split-grid">
            <div className="reveal">
              <p className="section-label">Our Purpose</p>
              <h2>The music is already playing.</h2>
              <p>
                People are not searching for a church. They are searching for something that makes them
                feel less alone. Worship music is reaching secular audiences on TikTok and Spotify at
                scale, not because people seek religion, but because the music moves them.
              </p>
              <p>
                Positive Energy Church was founded in 2020 on a simple belief: every person carries a
                spark of divine energy, and when that energy is awakened and shared, it becomes a
                healing force for the world.
              </p>
            </div>
            <aside className="quote-card reveal" data-testid="founder-quote">
              <p>"Spirituality is a frequency, and we're here to help you tune in."</p>
              <span>Minister Ty "GWY" Wilson, Founder</span>
              <ul>
                <li>No doctrine required</li>
                <li>All backgrounds welcome</li>
                <li>Music-first, judgment-free</li>
                <li>Service as spiritual practice</li>
                <li>Community over ceremony</li>
              </ul>
            </aside>
          </div>
        </section>

        {/* ── Seven Pillars ── */}
        <section id="pillars" className="section-pad dark-panel" data-testid="pillars-section">
          <div className="container center-head reveal">
            <p className="section-label">The Practice</p>
            <h2>The Seven Pillars of Positive Energy</h2>
            <p>These are not rules. They are practices. Habits. Commitments.</p>
          </div>
          <div className="container pillars-grid">
            {pillars.map(({ name, icon: Icon, body }) => (
              <article
                className="pillar-card reveal"
                key={name}
                data-testid={`pillar-${name.toLowerCase()}`}
              >
                <Icon size={26} />
                <h3>{name}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Live Services ── */}
        <section id="services" className="section-pad services-section" data-testid="services-section">
          <div className="container split-grid wide-left">
            <div className="reveal">
              <p className="section-label">Live Services</p>
              <h2>Saturday is the heartbeat.</h2>
              <div className="schedule-card">
                {services.map(([day, time, event]) => (
                  <div className="schedule-row" key={`${day}-${time}`}>
                    <b>{day}</b>
                    <strong>{time}</strong>
                    <span>{event}</span>
                  </div>
                ))}
              </div>
            </div>
            <aside className="watch-card reveal" data-testid="watch-card">
              <Music size={32} />
              <h3>Watch This Saturday</h3>
              <p>
                Join us live on YouTube and Facebook every Saturday at 1 PM.
                Free to attend. No sign-up required.
              </p>
              <div className="button-stack">
                <a className="btn primary" href="#join" data-testid="watch-live-btn">Watch Live</a>
                <a className="btn secondary" href="#services" data-testid="view-replays-btn">View Replays</a>
              </div>
              <small>
                No congregation photos during services. The Beat shares their own images on their own terms.
              </small>
            </aside>
          </div>
        </section>

        {/* ── Community Services ── */}
        <section id="community" className="section-pad community-section" data-testid="community-section">
          <div className="container center-head reveal">
            <p className="section-label">Outreach</p>
            <h2>Positive energy shows up in action.</h2>
            <p>
              We meet people where they are — in grief, in need, in growth, and in celebration.
              These are the ways The Beat serves our community beyond Sunday.
            </p>
          </div>
          <div className="container community-grid">
            {communityServices.map(({ name, detail, icon: Icon }) => (
              <article
                className="community-card reveal"
                key={name}
                data-testid={`service-${name.toLowerCase().replace(/[\s&/]+/g, '-')}`}
              >
                <div className="community-icon"><Icon size={28} /></div>
                <h3>{name}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
          <div className="container community-cta reveal">
            <a className="btn primary" href="#join" data-testid="community-join-cta">
              Get Involved <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* ── Products & Services ── */}
        <section id="offerings" className="section-pad offerings-section" data-testid="offerings-section">
          <div className="container center-head reveal">
            <p className="section-label">Products &amp; Services</p>
            <h2>Everything we offer, in one place.</h2>
            <p>
              From counseling to retreats, coaching to concerts — we are here to serve
              every season of your journey.
            </p>
          </div>
          <div className="container offerings-grid">
            {productsServices.map(({ name, price, icon: Icon, description }) => (
              <article
                className="offering-card reveal"
                key={name}
                data-testid={`offering-${name.toLowerCase().replace(/[\s&/]+/g, '-')}`}
              >
                <div className="offering-top">
                  <div className="offering-icon"><Icon size={26} /></div>
                  <span className="offering-price" data-testid={`offering-price-${name.toLowerCase().replace(/[\s&/]+/g, '-')}`}>{price}</span>
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
                <a className="offering-link" href="#join" data-testid={`offering-cta-${name.toLowerCase().replace(/[\s&/]+/g, '-')}`}>
                  Learn More <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
          <div className="container community-cta reveal" style={{ marginTop: '20px' }}>
            <a className="btn primary" href="#join" data-testid="offerings-join-cta">
              Get Started <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* ── Join The Beat ── */}
        <section id="join" className="section-pad join-section" data-testid="join-section">
          <div className="container split-grid">
            <div className="reveal">
              <p className="section-label">Join The Beat</p>
              <h2>Start with the free eBook. Stay for the energy.</h2>
              <div className="step-list">
                {joinSteps.map(([num, title, body]) => (
                  <div className="step" key={num} data-testid={`step-${num}`}>
                    <span>{num}</span>
                    <div>
                      <strong>{title}</strong>
                      <p>{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form className="join-form reveal" onSubmit={submitJoin} data-testid="join-form">
              <h3>Get My Free eBook</h3>
              <label>
                First Name
                <input required placeholder="Your first name" data-testid="join-firstname-input" />
              </label>
              <label>
                Email Address
                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  data-testid="join-email-input"
                />
              </label>
              <label>
                Where are you coming from?
                <select defaultValue="" data-testid="join-source-select">
                  <option value="" disabled>Choose one</option>
                  <option>Seeking spiritual community</option>
                  <option>Love music and worship</option>
                  <option>Invited by a friend</option>
                  <option>Curious, but skeptical</option>
                  <option>Returning to faith</option>
                  <option>Rather not say</option>
                </select>
              </label>
              <button className="btn primary" type="submit" data-testid="join-submit-btn">
                Join The Beat: Get My Free eBook
              </button>
              {joined && (
                <p className="success" data-testid="join-success-msg">
                  Welcome to The Beat! Check your email for your free eBook.
                </p>
              )}
            </form>
          </div>
        </section>

        {/* ── Membership ── */}
        <section id="membership" className="section-pad dark-panel" data-testid="membership-section">
          <div className="container center-head reveal">
            <p className="section-label">Membership</p>
            <h2>Choose your level of connection.</h2>
          </div>
          <div className="container tiers-grid">
            {tiers.map((tier) => (
              <article
                className={`tier-card reveal${tier.featured ? ' featured' : ''}`}
                key={tier.name}
                data-testid={`tier-${tier.name.toLowerCase().replace(/\s+/g, '-').replace(/\+/g, 'plus')}`}
              >
                {tier.badge && <span className="badge">{tier.badge}</span>}
                <h3>{tier.name}</h3>
                <strong
                  className="price"
                  data-testid={`tier-price-${tier.name.toLowerCase().replace(/[\s+]/g, '-')}`}
                >
                  {tier.price}
                </strong>
                <ul>
                  {tier.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={17} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  className="btn secondary"
                  href="#join"
                  data-testid={`tier-select-${tier.name.toLowerCase().replace(/[\s+]/g, '-')}`}
                >
                  Select Tier
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* ── Give ── */}
        <section id="give" className="section-pad give-section" data-testid="give-section">
          <div className="container split-grid">
            <div className="reveal">
              <p className="section-label">Give</p>
              <h2>Your giving is positive energy in action.</h2>
              <p>
                Every contribution funds our music, outreach events, and community programs.
                Any amount makes a difference. Recurring giving keeps The Beat going.
              </p>
            </div>
            <div className="give-card reveal" data-testid="give-card">
              <div className="amounts">
                {GIVE_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    className={amt === selectedAmount ? 'active' : ''}
                    onClick={() => setSelectedAmount(amt)}
                    data-testid={`give-amount-${amt.replace('$', '').toLowerCase()}`}
                  >
                    {amt}
                  </button>
                ))}
              </div>
              <a
                className="btn primary"
                href="https://stripe.com"
                target="_blank"
                rel="noreferrer"
                data-testid="give-stripe-btn"
              >
                Give Now <Gift size={18} />
              </a>
              <small>Secure via Stripe &middot; Recurring available &middot; Tax-deductible</small>
            </div>
          </div>
        </section>

        {/* ── Shop ── */}
        <section id="shop" className="section-pad shop-section" data-testid="shop-section">
          <div className="container split-grid">
            <div className="reveal">
              <p className="section-label">#WearYourFrequency</p>
              <h2>Positive Energy, on your chest.</h2>
              <p>
                The PE clothing line gives The Beat a visible signal.
                T-shirts, hoodies, and hats via print-on-demand.
              </p>
              <a className="btn primary" href="#shop" data-testid="shop-now-btn">
                Shop Now <ShoppingBag size={18} />
              </a>
            </div>
            <div className="merch-card reveal" data-testid="merch-card">
              <img src={LOGO_URL} alt="Positive Energy Church Clothing Line" className="merch-logo" />
              <h3>Positive Energy</h3>
              <p>Clothing Line</p>
              <span>#WEARYOURFREQUENCY</span>
            </div>
          </div>
        </section>

      </main>

      {/* ── Footer ── */}
      <footer data-testid="footer">
        <div className="container footer-inner">
          <div className="footer-brand" data-testid="footer-brand">
            <img src={LOGO_URL} alt="PE Church Logo" className="footer-logo" />
            <div>
              <strong>Positive Energy Church</strong>
              <p>High Spirits. Deep Roots. Total Love.</p>
              <p className="footer-contact" data-testid="footer-address">26243 State Hwy 51, Wagoner OK 74467</p>
              <p className="footer-contact" data-testid="footer-phone">
                <a href="tel:+15392541096">539-254-1096</a>
              </p>
            </div>
          </div>
          <nav aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-testid={`footer-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="social-links" data-testid="social-links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="social-btn"
                data-testid={`social-${label.toLowerCase()}`}
              >
                {Icon ? <Icon size={18} /> : <TikTokIcon size={18} />}
              </a>
            ))}
          </div>
          <small data-testid="footer-copyright">© 2026 Positive Energy Church. All rights reserved.</small>
        </div>
      </footer>
    </>
  );
}

export default App;

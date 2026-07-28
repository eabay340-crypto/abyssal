import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { submitToInbox } from "../lib/inbox";
import { Seo } from "../seo/Seo";
import { DEFAULT_SEO } from "../seo/site";
import { homeJsonLdGraph } from "../seo/jsonld";

const WORK = [
  {
    index: "01",
    name: "Marea Atelier",
    desc: "Zanaatkâr bir moda markası için sakin, dokunsal bir e-ticaret deneyimi.",
    tags: ["Marka", "E-ticaret", "Art Direction"],
    href: "https://marea-atelier.vercel.app",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
    alt: "Marea Atelier demo — soyut deniz yeşili doku ve moda markası görsel dili",
    width: 1400,
    height: 933,
  },
  {
    index: "02",
    name: "Nord Depth",
    desc: "Deniz araştırması girişimi için veri ağırlıklı, güven veren kurumsal site.",
    tags: ["Web", "UI Sistemi", "İçerik"],
    href: "https://nord-depth.vercel.app",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1400&q=80",
    alt: "Nord Depth demo — derin okyanus ve araştırma odaklı kurumsal web görseli",
    width: 1400,
    height: 933,
  },
  {
    index: "03",
    name: "Lumen Studio",
    desc: "Mimari stüdyo için portföy öncelikli, yavaş ritimli dijital vitrin.",
    tags: ["Portföy", "Motion", "Kimlik"],
    href: "https://lumen-studio-black.vercel.app",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    alt: "Lumen Studio demo — sakin okyanus ufku ve mimari portföy atmosferi",
    width: 1400,
    height: 933,
  },
] as const;

const SERVICES = [
  {
    num: "01",
    title: "Marka kimliği",
    text: "İsim, tipografi ve görsel dil — markanın derinliğini ilk bakışta hissettiren sistemler.",
  },
  {
    num: "02",
    title: "Web deneyimi",
    text: "Hızlı, etkileyici ve hikâye odaklı siteler. Her ekran bir niyetle yer alır.",
  },
  {
    num: "03",
    title: "Dijital ürün",
    text: "Arayüz ve etkileşim tasarımıyla ürününüzü net, akılda kalır hale getiririz.",
  },
] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setSending(true);
    try {
      await submitToInbox({
        source: "Abyssal",
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        message: String(data.get("message") || ""),
      });
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  const motionProps = reduceMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.25 },
      };

  return (
    <>
      <Seo
        title={DEFAULT_SEO.title}
        description={DEFAULT_SEO.description}
        path="/"
        jsonLd={homeJsonLdGraph()}
      />

      <header className={`nav${scrolled || menuOpen ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#top" className="nav-logo" onClick={closeMenu}>
            Abyssal
          </a>
          <button
            className={`nav-toggle${menuOpen ? " open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={menuOpen}
            aria-controls="ana-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
          <nav id="ana-menu" aria-label="Ana menü">
            <ul className={`nav-links${menuOpen ? " open" : ""}`}>
              <li>
                <a href="#isler" onClick={closeMenu}>
                  İşler
                </a>
              </li>
              <li>
                <a href="#hizmetler" onClick={closeMenu}>
                  Hizmetler
                </a>
              </li>
              <li>
                <a href="#yaklasim" onClick={closeMenu}>
                  Yaklaşım
                </a>
              </li>
              <li>
                <a href="#iletisim" className="nav-cta" onClick={closeMenu}>
                  İletişim
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-media">
            <img
              src="https://images.unsplash.com/photo-1682687220063-4742bd7fd538?auto=format&fit=crop&w=2000&q=80"
              alt="Abyssal web tasarım ajansı — derin okyanus ve ışık huzmeleri hero görseli"
              width={2000}
              height={1333}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero-caustics" aria-hidden="true" />
          <div className="hero-content">
            <motion.h1
              id="hero-heading"
              className="hero-brand"
              initial={reduceMotion ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Abyss<em>al</em>
            </motion.h1>
            <motion.div
              className="hero-copy"
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="hero-headline">
                Derinliklerin dilinde web tasarımı.
              </p>
              <p className="hero-sub">
                Markalar için sakin, güçlü ve akılda kalan dijital deneyimler
                üretiyoruz.
              </p>
            </motion.div>
            <motion.div
              className="hero-actions"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a className="btn-primary" href="#iletisim">
                Projenizi konuşalım
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a className="btn-ghost" href="#isler">
                Seçilmiş işler
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </motion.div>
          </div>
        </section>

        <section className="section work" id="isler" aria-labelledby="isler-title">
          <div className="container">
            <motion.div {...motionProps} variants={fadeUp}>
              <span className="section-label">Seçilmiş işler</span>
              <h2 id="isler-title" className="section-title">
                Yüzeye çıkan işler
              </h2>
              <p className="section-lead">
                Her proje bir derinlikte başlar: net bir marka niyeti, sonra onu
                taşıyan arayüz. Kartlara tıklayarak canlı siteleri açın.
              </p>
              <p className="demo-note">
                Portföydeki üç site <strong>demo / konsept</strong> çalışmasıdır —
                gerçek müşteri yayını değil, Abyssal’ın tasarım dilini gösteren
                örneklerdir.
              </p>
            </motion.div>
          </div>
          <div className="container-wide">
            <div className="work-list">
              {WORK.map((item, i) => (
                <motion.a
                  key={item.name}
                  className="work-item"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} sitesini aç`}
                  {...motionProps}
                  variants={fadeUp}
                  custom={i * 0.05}
                >
                  <div className="work-meta">
                    <span className="work-index">{item.index}</span>
                    <span className="work-demo">Demo · Konsept</span>
                    <h3 className="work-name">{item.name}</h3>
                    <p className="work-desc">{item.desc}</p>
                    <div className="work-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="work-open">
                      Siteyi aç
                      <span className="btn-arrow" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </div>
                  <div className="work-visual">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section services"
          id="hizmetler"
          aria-labelledby="hizmetler-title"
        >
          <div className="container">
            <motion.div {...motionProps} variants={fadeUp}>
              <span className="section-label">Hizmetler</span>
              <h2 id="hizmetler-title" className="section-title">
                Ne sunuyoruz
              </h2>
              <p className="section-lead">
                Tasarımdan yayına — markanızın dijital yüzünü tek bir dilde
                kuruyoruz.
              </p>
            </motion.div>
            <div className="services-grid">
              {SERVICES.map((s, i) => (
                <motion.article
                  key={s.num}
                  className="service"
                  {...motionProps}
                  variants={fadeUp}
                  custom={i}
                >
                  <div className="service-num">{s.num}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section about"
          id="yaklasim"
          aria-labelledby="yaklasim-title"
        >
          <div className="container">
            <div className="about-layout">
              <motion.div
                className="about-visual"
                {...motionProps}
                variants={fadeUp}
              >
                <img
                  src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=80"
                  alt="Abyssal yaklaşımı — tasarım ekranı ve çalışma masasında UI prototipi"
                  width={1200}
                  height={1500}
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
              <motion.div {...motionProps} variants={fadeUp} custom={1}>
                <span className="section-label">Yaklaşım</span>
                <h2 id="yaklasim-title" className="section-title">
                  Craft, tempo, odak
                </h2>
                <p className="about-quote">
                  “Gürültü değil, derinlik. İlk saniyede hissedilen bir niyet.”
                </p>
                <p className="about-text">
                  Abyssal, web tasarım ajansıdır. Araştırma, tipografi, motion ve
                  arayüzü aynı hikâyede birleştiririz — sade görünür, altında
                  titiz bir sistem işler.
                </p>
                <dl className="about-stats">
                  <div className="stat">
                    <dt>
                      <strong>Craft</strong>
                    </dt>
                    <dd>Tipografi, UI, motion</dd>
                  </div>
                  <div className="stat">
                    <dt>
                      <strong>Tempo</strong>
                    </dt>
                    <dd>Kısa, net döngüler</dd>
                  </div>
                  <div className="stat">
                    <dt>
                      <strong>Odak</strong>
                    </dt>
                    <dd>Tek dil, hızlı karar</dd>
                  </div>
                </dl>
              </motion.div>
            </div>
          </div>
        </section>

        <section
          className="section contact"
          id="iletisim"
          aria-labelledby="iletisim-title"
        >
          <div className="container">
            <motion.div {...motionProps} variants={fadeUp}>
              <span className="section-label">İletişim</span>
              <h2 id="iletisim-title" className="section-title">
                Birlikte inelim
              </h2>
              <p className="section-lead">
                Yeni bir site, kimlik veya ürün arayüzü için kısa bir not
                bırakın — 48 saat içinde dönüş yaparız.
              </p>
            </motion.div>

            {sent ? (
              <motion.p
                className="section-lead"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ color: "var(--bio)" }}
              >
                Mesajınız alındı. En kısa sürede size döneceğiz.
              </motion.p>
            ) : (
              <motion.form
                className="contact-form"
                onSubmit={onSubmit}
                {...motionProps}
                variants={fadeUp}
                custom={1}
              >
                <div className="field">
                  <label htmlFor="name">İsim</label>
                  <input id="name" name="name" required placeholder="Adınız" />
                </div>
                <div className="field">
                  <label htmlFor="email">E-posta</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="ornek@studio.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="message">Proje</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    required
                    placeholder="Ne üzerinde çalışmak istiyorsunuz?"
                  />
                </div>
                <button type="submit" className="btn-primary" disabled={sending}>
                  {sending ? "Gönderiliyor…" : "Gönder"}
                  {!sending && (
                    <span className="btn-arrow" aria-hidden="true">
                      →
                    </span>
                  )}
                </button>
              </motion.form>
            )}

            <p className="contact-alt">
              veya doğrudan yazın:{" "}
              <a href="mailto:hello@abyssal.studio">hello@abyssal.studio</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#top" className="footer-brand">
            Abyssal
          </a>
          <nav aria-label="Alt menü">
            <ul className="footer-links">
              <li>
                <a href="#isler">İşler</a>
              </li>
              <li>
                <a href="#hizmetler">Hizmetler</a>
              </li>
              <li>
                <a href="#iletisim">İletişim</a>
              </li>
            </ul>
          </nav>
          <p className="footer-copy">
            © {new Date().getFullYear()} Abyssal. Web tasarım ajansı.{" "}
            <Link to="/admin" rel="nofollow" style={{ color: "var(--mist)" }}>
              Admin
            </Link>
          </p>
        </div>
      </footer>
    </>
  );
}

export default HomePage;

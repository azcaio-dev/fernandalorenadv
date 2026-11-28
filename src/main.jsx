import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Scale, Menu, X, ArrowUpRight, ArrowRight, ShieldCheck, HeartHandshake,
  CalendarDays, UsersRound, Gavel, Heart, MessageCircle, CheckCircle2,
  FileText, Clock3, MapPin, Instagram, ChevronDown
} from "lucide-react";
import "./styles.css";

// Configure with the office's real WhatsApp number (country code + area code + number).
// Example format: "5581999999999". Keep empty until the client confirms it.
const WHATSAPP_NUMBER = "";
const WHATSAPP_MESSAGE = "Olá! Gostaria de informações sobre atendimento previdenciário.";

const areas = [
  {
    icon: CalendarDays,
    title: "Aposentadorias",
    description: "Orientação sobre modalidades, requisitos e planejamento previdenciário."
  },
  {
    icon: UsersRound,
    title: "Benefício assistencial",
    description: "Análise de possibilidades relacionadas ao BPC/LOAS."
  },
  {
    icon: Gavel,
    title: "Recursos e ações",
    description: "Atuação em recursos administrativos e demandas judiciais."
  },
  {
    icon: Heart,
    title: "Auxílio e benefícios",
    description: "Orientação sobre auxílio-doença e demais benefícios previdenciários."
  }
];

const steps = [
  { number: "01", title: "Entre em contato", text: "Conte brevemente o que você precisa e tire suas primeiras dúvidas." },
  { number: "02", title: "Receba orientação", text: "Entenda quais informações e documentos são importantes para a análise." },
  { number: "03", title: "Acompanhe seu caso", text: "Tenha acompanhamento e informações claras sobre as próximas etapas." }
];

function whatsappUrl(message = WHATSAPP_MESSAGE) {
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : "#contato";
}

function Brand({ light = false }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="#inicio" aria-label="Fernanda Lóren, início">
      <span className="brand-mark"><Scale size={27} strokeWidth={1.25} /></span>
      <span className="brand-copy">
        <strong>FERNANDA LÓREN</strong>
        <small>ADVOCACIA PREVIDENCIÁRIA</small>
      </span>
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", subject: "" });
  const [formMessage, setFormMessage] = useState("");

  const closeMenu = () => setMenuOpen(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    const message = `Olá! Meu nome é ${form.name}. Meu telefone é ${form.phone}. Gostaria de atendimento sobre: ${form.subject}.`;
    if (!WHATSAPP_NUMBER) {
      setFormMessage("O formulário está pronto. Para receber mensagens, configure o WhatsApp do escritório em src/main.jsx.");
      return;
    }
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    setFormMessage("Sua mensagem foi preparada para envio pelo WhatsApp.");
  };

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <Brand light />
          <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Navegação principal">
            {[
              ["Início", "#inicio"], ["Sobre", "#sobre"], ["Áreas de atuação", "#atuacao"],
              ["Como funciona", "#como-funciona"], ["Dúvidas", "#duvidas"], ["Contato", "#contato"]
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>{label}</a>
            ))}
            <a className="mobile-nav-cta" href={whatsappUrl()} onClick={closeMenu}>
              <MessageCircle size={17} /> Fale conosco
            </a>
          </nav>
          <a className="nav-cta" href={whatsappUrl()}>
            <MessageCircle size={17} /> Fale conosco <ArrowUpRight size={15} />
          </a>
          <button className="menu-toggle" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">ADVOCACIA PREVIDENCIÁRIA</p>
            <h1>Seu direito<br />previdenciário<br /><em>em boas mãos.</em></h1>
            <p className="hero-description">Atendimento humanizado e orientação jurídica especializada para ajudar você a compreender seus direitos.</p>
            <a className="button button-sand" href={whatsappUrl()}>
              <MessageCircle size={19} /> Fale agora pelo WhatsApp <ArrowRight size={17} />
            </a>
            <div className="hero-note"><ShieldCheck size={17} /> Informação clara e atendimento próximo</div>
          </div>
          <div className="hero-photo" role="img" aria-label="Retrato profissional da advogada Fernanda Lóren">
            <div className="photo-shade"></div>
            <div className="photo-caption"><span>FERNANDA LÓREN</span><small>ADVOCACIA PREVIDENCIÁRIA</small></div>
          </div>
          <div className="hero-bottomline"><span>01</span><i></i><span>ORIENTAÇÃO • CONFIANÇA • CUIDADO</span></div>
        </section>

        <section className="about section-light" id="sobre">
          <div className="about-image">
            <img src="/fernanda-loren.jpg" alt="Fernanda Lóren, advogada" />
            <div className="image-stamp"><Scale size={22} /><span>ÉTICA E<br />COMPROMISSO</span></div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">SOBRE FERNANDA LÓREN <span></span></p>
            <h2>Advocacia com <em>escuta, cuidado</em> e compromisso.</h2>
            <p className="body-large">Atuação em Direito Previdenciário, com atenção às necessidades de cada pessoa e à defesa dos seus direitos.</p>
            <p>O atendimento é conduzido com responsabilidade, clareza e dedicação, para que você compreenda as possibilidades do seu caso e os caminhos disponíveis.</p>
            <a className="text-link" href="#contato">Conheça o atendimento <ArrowUpRight size={17} /></a>
          </div>
          <div className="values">
            <div className="value-item"><span><ShieldCheck /></span><div><strong>Atendimento personalizado</strong><small>Respeito à sua história e necessidade.</small></div></div>
            <div className="value-item"><span><Scale /></span><div><strong>Conhecimento técnico</strong><small>Orientação responsável e cuidadosa.</small></div></div>
            <div className="value-item"><span><HeartHandshake /></span><div><strong>Compromisso com seus direitos</strong><small>Transparência em cada etapa.</small></div></div>
          </div>
        </section>

        <section className="practice" id="atuacao">
          <div className="practice-decoration"><Scale size={170} strokeWidth={0.55} /></div>
          <div className="section-heading centered">
            <p className="eyebrow eyebrow-light"><span></span> ÁREAS DE ATUAÇÃO <span></span></p>
            <h2>Orientação jurídica para<br /><em>cada etapa da sua vida.</em></h2>
            <p>Conheça algumas das demandas atendidas na área previdenciária.</p>
          </div>
          <div className="area-grid">
            {areas.map(({ icon: Icon, title, description }, index) => (
              <article className="area-card" key={title}>
                <span className="area-number">0{index + 1}</span>
                <div className="area-icon"><Icon size={27} strokeWidth={1.5} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <a href="#contato" aria-label={`Consultar sobre ${title}`}><ArrowUpRight size={19} /></a>
              </article>
            ))}
          </div>
          <p className="practice-disclaimer">A análise de cada situação depende das informações e documentos apresentados.</p>
        </section>

        <section className="process section-light" id="como-funciona">
          <div className="process-intro">
            <p className="eyebrow">COMO FUNCIONA</p>
            <h2>Um atendimento <em>simples e próximo.</em></h2>
            <p>Você não precisa entender tudo sobre o processo. O primeiro passo é conversar e explicar sua situação.</p>
            <a className="button button-navy" href={whatsappUrl()}>Começar uma conversa <ArrowRight size={17} /></a>
          </div>
          <div className="steps">
            {steps.map((step) => (
              <article className="step" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div className="step-line"></div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="faq" id="duvidas">
          <div className="faq-heading">
            <p className="eyebrow">DÚVIDAS FREQUENTES</p>
            <h2>Informação também é <em>um direito.</em></h2>
            <p>Algumas respostas iniciais para ajudar você a dar o próximo passo.</p>
          </div>
          <div className="faq-list">
            {[
              ["Quais documentos devo apresentar?", "Os documentos variam conforme o benefício ou a situação. No primeiro contato, você recebe orientação sobre o que pode ser necessário para analisar seu caso."],
              ["Posso tirar dúvidas antes de contratar?", "Sim. O contato inicial serve para explicar sua situação e entender qual tipo de orientação pode ser adequado."],
              ["O atendimento pode ser online?", "A possibilidade de atendimento remoto deve ser confirmada diretamente com o escritório, conforme a necessidade do caso."],
              ["Cada caso tem garantia de resultado?", "Não. O resultado depende das circunstâncias, documentos, requisitos legais e análise dos órgãos ou do Poder Judiciário. Nenhum resultado pode ser garantido antecipadamente."]
            ].map(([question, answer], index) => (
              <article className={`faq-item ${faqOpen === index ? "faq-active" : ""}`} key={question}>
                <button onClick={() => setFaqOpen(faqOpen === index ? -1 : index)} aria-expanded={faqOpen === index}>
                  <span>{question}</span><ChevronDown size={19} />
                </button>
                {faqOpen === index && <p>{answer}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contato">
          <div className="contact-copy">
            <p className="eyebrow eyebrow-light">VAMOS CONVERSAR?</p>
            <h2>O primeiro passo pode ser <em>uma conversa.</em></h2>
            <p>Entre em contato para explicar sua situação e receber orientações sobre o atendimento.</p>
            <div className="contact-detail"><MessageCircle size={20} /><span><strong>WhatsApp</strong><small>Fale diretamente com o escritório</small></span></div>
            <div className="contact-detail"><Clock3 size={20} /><span><strong>Atendimento</strong><small>Consulte disponibilidade e horários</small></span></div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Solicite um contato</h3>
            <p>Preencha seus dados para iniciar a conversa.</p>
            <label>Seu nome<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Como podemos chamar você?" /></label>
            <label>Telefone / WhatsApp<input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(00) 00000-0000" inputMode="tel" /></label>
            <label>Como podemos ajudar?<textarea required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Conte brevemente o que você precisa..." rows="3" /></label>
            <button className="button button-navy form-submit" type="submit">Enviar pelo WhatsApp <ArrowUpRight size={17} /></button>
            {formMessage && <p className="form-message" role="status">{formMessage}</p>}
            <small className="privacy-note"><CheckCircle2 size={13} /> Seus dados serão usados para retorno do escritório.</small>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <Brand light />
          <p className="footer-phrase">Seu direito, <em>nossa prioridade.</em></p>
          <div className="footer-social">
            <a href={whatsappUrl()} aria-label="WhatsApp"><MessageCircle /></a>
            <a href="#contato" aria-label="Instagram do escritório"><Instagram /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Fernanda Lóren. Todos os direitos reservados.</span>
          <span>Advocacia Previdenciária</span>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

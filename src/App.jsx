import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Star, WhatsappLogo, Flower, Plant, Gift, Basket, Tree, Leaf } from '@phosphor-icons/react'
import './App.css'

const WA = 'https://wa.me/5548984703741?text=Olá! Gostaria de encomendar um arranjo na Mundo Verde!'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.55 } }),
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

function Stars({ size = 14 }) {
  return <div style={{ display: 'flex', gap: 2 }}>{[0,1,2,3,4].map(i => <Star key={i} size={size} weight="fill" color="#3A7D44" />)}</div>
}

function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-brand"><span>Mundo</span> Verde</div>
      <a href={WA} target="_blank" rel="noopener noreferrer" className="nb">
        <WhatsappLogo size={16} weight="duotone" /> Encomendar
      </a>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero">
      <motion.div className="hero-badge" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
        <Flower size={14} weight="fill" /> Nota 4.7 no Google
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
        Flores que falam<br /><span className="g">o que palavras não dizem</span>
      </motion.h1>
      <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        Floricultura em Ingleses, Florianópolis. Arranjos, plantas, cestas e decoração com carinho artesanal.
      </motion.p>
      <motion.div className="hero-quote" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
        <p>&ldquo;Arranjos lindíssimos e atendimento maravilhoso! Sempre compro aqui.&rdquo;</p>
        <cite>— Cliente via Google Reviews</cite>
      </motion.div>
      <motion.a href={WA} target="_blank" rel="noopener noreferrer" className="btn" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} whileHover={{ scale: 1.03 }}>
        <WhatsappLogo size={20} weight="duotone" /> Encomendar pelo WhatsApp
      </motion.a>
    </section>
  )
}

const services = [
  { icon: <Flower size={26} weight="duotone" />, title: 'Arranjos Florais', desc: 'Arranjos artesanais para aniversários, casamentos, formaturas e datas especiais.' },
  { icon: <Plant size={26} weight="duotone" />, title: 'Plantas & Vasos', desc: 'Plantas decorativas, suculentas, orquídeas e vasos para presentear ou decorar.' },
  { icon: <Gift size={26} weight="duotone" />, title: 'Cestas & Presentes', desc: 'Cestas de café da manhã, chocolates, pelúcias e kits para surpreender.' },
  { icon: <Basket size={26} weight="duotone" />, title: 'Decoração', desc: 'Decoração para festas, eventos corporativos e ambientes residenciais.' },
  { icon: <Tree size={26} weight="duotone" />, title: 'Jardins', desc: 'Consultoria e montagem de jardins verticais e paisagismo residencial.' },
  { icon: <Leaf size={26} weight="duotone" />, title: 'Coroas & Homenagens', desc: 'Coroas e arranjos fúnebres com respeito e sensibilidade. Entrega rápida.' },
]

function Services() {
  return (
    <section className="svc sp" id="servicos">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Serviços</span>
          <h2>O que oferecemos</h2>
          <p>Cada arranjo feito com carinho e atenção aos detalhes</p>
        </motion.div>
        <motion.div className="sg" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {services.map((s, i) => (
            <motion.div key={i} className="sc" variants={fadeUp} custom={i}>
              <div className="si">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div style={{ textAlign: 'center', marginTop: 36 }} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn">
            <WhatsappLogo size={18} weight="duotone" /> Fazer Encomenda
          </a>
        </motion.div>
      </div>
    </section>
  )
}

const reviews = [
  { text: 'Arranjos lindos e preço justo. Sempre surpreendo minha esposa com flores daqui.', author: 'Carlos M.' },
  { text: 'Atendimento carinhoso e flores sempre frescas. A melhor floricultura de Ingleses!', author: 'Patrícia S.' },
  { text: 'Encomendei uma cesta de café da manhã e ficou perfeita. Super caprichada!', author: 'Marina R.' },
  { text: 'Decoração do meu casamento foi toda feita aqui. Ficou um sonho!', author: 'Juliana T.' },
  { text: 'Entrega rápida e arranjo chegou impecável. Nota 10 sempre!', author: 'Rafael A.' },
  { text: 'Compro todas as plantas pra casa aqui. Atendimento excelente e bom gosto.', author: 'Ana L.' },
]

function Reviews() {
  return (
    <section className="rev sp" id="depoimentos">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Depoimentos</span>
          <h2>Clientes que confiam</h2>
          <p>35 avaliações com nota 4.7 no Google</p>
        </motion.div>
        <motion.div className="rg" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {reviews.map((r, i) => (
            <motion.div key={i} className="rc" variants={fadeUp} custom={i}>
              <div className="rc-stars"><Stars /></div>
              <p className="rc-txt">&ldquo;{r.text}&rdquo;</p>
              <div className="rc-auth">{r.author}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta sp">
      <div className="mx">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2>Quer surpreender<br /><span className="g">alguém especial?</span></h2>
          <p>Encomende pelo WhatsApp. Entregamos em Ingleses e região.</p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn">
            <WhatsappLogo size={20} weight="duotone" /> Encomendar Agora
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="mx">
        <div className="footer-brand">Floricultura Mundo Verde</div>
        <div className="footer-info">Ingleses do Rio Vermelho — Florianópolis/SC<br />Fone: (48) 98470-3741</div>
        <div className="footer-links">
          <a href={WA} target="_blank" rel="noopener noreferrer" className="fl"><WhatsappLogo size={14} weight="duotone" /> WhatsApp</a>
        </div>
        <div className="footer-copy">© 2026 Floricultura Mundo Verde. Todos os direitos reservados.</div>
      </div>
    </footer>
  )
}

function FloatingCta() {
  return (
    <motion.a href={WA} target="_blank" rel="noopener noreferrer" className="fbtn" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} whileHover={{ scale: 1.05 }}>
      <WhatsappLogo size={18} weight="duotone" /> Encomendar
    </motion.a>
  )
}

function App() {
  return (
    <>
      <Helmet>
        <title>Floricultura Mundo Verde | Ingleses — Florianópolis</title>
        <meta name="description" content="Floricultura em Ingleses, Florianópolis. Arranjos, plantas, cestas e decoração. Nota 4.7." />
      </Helmet>
      <Navbar />
      <Hero />
      <Services />
      <Reviews />
      <Cta />
      <Footer />
      <FloatingCta />
    </>
  )
}

export default App

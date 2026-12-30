
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Play,
  Film,
  Clapperboard,
  Sparkles,
  Menu,
  Mail,
} from "lucide-react";

import "./App.css";import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <nav className="navbar">
  <a href="#home" className="logo">
    <span>FAITH</span> ASUOMA
  </a>

  {/* Desktop social links */}
  <div className="social-links">
    <a href="YOUR_INSTAGRAM_LINK" target="_blank" rel="noreferrer">
      Instagram
    </a>

    <a href="YOUR_YOUTUBE_LINK" target="_blank" rel="noreferrer">
      YouTube
    </a>

    <a href="YOUR_TIKTOK_LINK" target="_blank" rel="noreferrer">
      TikTok
    </a>
  </div>

  <a href="#queenstella-case-study" className="case-nav-link">
    Case Studies
  </a>

  <a href="#contact" className="nav-button">
    Let's Talk <ArrowUpRight size={16} />
  </a>

  <button
    className="menu-button"
    aria-label={menuOpen ? "Close menu" : "Open menu"}
    aria-expanded={menuOpen}
    onClick={() => setMenuOpen(!menuOpen)}
  >
    <Menu />
  </button>
</nav>

{menuOpen && (
  <div className="mobile-nav">
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
    <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
    <a href="#queenstella-case-study" onClick={() => setMenuOpen(false)}>
      Case Studies
    </a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

    <div className="mobile-social-links">
      <a href="YOUR_INSTAGRAM_LINK" target="_blank" rel="noreferrer">
        Instagram
      </a>

      <a href="YOUR_YOUTUBE_LINK" target="_blank" rel="noreferrer">
        YouTube
      </a>

      <a href="YOUR_TIKTOK_LINK" target="_https://www.youtube.com/@asuomafaith" rel="noreferrer">
        TikTok
      </a>
    </div>
  </div>
)}
      <section className="hero" id="home">
        <motion.div
  className="hero-content"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, ease: "easeOut" }}
>
          <p className="eyebrow">
            <Sparkles size={15} /> MULTIDISCIPLINARY DIGITAL CREATIVE</p>

         <motion.h1>
  <motion.span
    className="hero-title-line"
    initial={{ clipPath: "inset(0 100% 0 0)" }}
    animate={{ clipPath: "inset(0 0% 0 0)" }}
    transition={{ duration: 0.9, delay: 1.1, ease: "linear" }}
  >
    I CREATE.
  </motion.span>

  <motion.span
    className="hero-title-line"
    initial={{ clipPath: "inset(0 100% 0 0)" }}
    animate={{ clipPath: "inset(0 0% 0 0)" }}
    transition={{ duration: 0.9, delay: 2.1, ease: "linear" }}
  >
    I DESIGN.
  </motion.span>

  <motion.span
    className="hero-title-line hero-title-highlight"
    initial={{ clipPath: "inset(0 100% 0 0)" }}
    animate={{ clipPath: "inset(0 0% 0 0)" }}
    transition={{ duration: 1, delay: 3.1, ease: "linear" }}
  >
    I INNOVATE.
  </motion.span>
</motion.h1>
  <p className="hero-description">
  I'm Faith Asuoma, a digital creative combining AI video
  creation, website design and product design to transform
  ideas into engaging visual stories and meaningful digital
  experiences.
</p>

          <div className="hero-actions">
            <a href="#portfolio" className="gold-button">
              Explore My Work <ArrowUpRight size={18} />
            </a>
            <a href="#about" className="text-button">
              Discover More
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>AI</strong>
              <span>POWERED CREATION</span>
            </div>
            <div>
              <strong>∞ WEBSITE DESIGN</strong>
              <span>CREATIVE POSSIBILITIES</span>
            </div>
          </div>
        </motion.div>

        <div className="hero-visual">   
          <div className="visual-frame">
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline>
            <source src="/Videos/hero-video.mp4" type="video/mp4" />
              Your browser does not support the video.
            </video>

            <div className="visual-overlay">
              <span>CREATIVE VISUALS / 001</span>
              <span>SCROLL TO EXPLORE</span>
          </div>
        </div>
          <div className="floating-label">
            <Sparkles size={16} />
            <span>CREATIVITY WITHOUT LIMITS</span>
          </div>
        </div>
      </section>
     <motion.section
  className="about section"
  id="about"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.5 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
>
        <motion.p
  className="eyebrow"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, delay: 0.3 }}
>
  ABOUT ME
</motion.p>
         <motion.h2
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 1, delay: 0.7 }}
>
  DESIGNING IDEAS.
  <br />
  <span>CREATING EXPERIENCES.</span>
</motion.h2>
  <motion.p
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 1, delay: 1.1 }}
>
    I am Faith Asuoma, a multidisciplinary digital creative
    passionate about transforming ideas into meaningful digital
    experiences. My work combines creativity, technology and
    innovation across AI video creation, website design and
    product design.
  </motion.p>
      </motion.section>
      <motion.section
  className="services section"
  id="services"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
>
        <p className="eyebrow">WHAT I CREATE</p>
        <h2>MY CREATIVE SERVICES</h2>
        <div className="service-grid">
  <motion.article
  className="service-card"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
>
            <Film />
            <h3>Cinematic AI Videos</h3>
            <p>Visual storytelling and cinematic scenes created with AI.</p>
          </motion.article>

          <motion.article
  className="service-card"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
>
            <Sparkles />
            <h3>Website Designer</h3>
             <p>
        Designing modern, responsive and visually appealing
        websites that deliver great user experiences.
      </p>
          </motion.article>
          <motion.article
  className="service-card"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
>
            <Clapperboard />
            <h3>Product Designer</h3>
            <p>
        Creating intuitive user interfaces, digital products
        and user-centred experiences through UI/UX design.
      </p>
          </motion.article>
        </div>
      </motion.section>
      <section className="portfolio section" id="portfolio">
        <p className="eyebrow">SELECTED WORKS</p>
        <h2>
          MY CREATIVE <span>PORTFOLIO.</span>
        </h2>
        <p className="section-intro">
          A showcase of my creativity, design thinking and digital projects.
        </p>
        <div className="portfolio-grid">
          {/* AI VIDEO */}
          
<motion.article
  className="portfolio-card"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1, delay: 0, ease: "easeOut" }}
  onClick={() =>
    document.getElementById("ai-video-case-study").scrollIntoView({
      behavior: "smooth",
    })
  }
  style={{ cursor: "pointer" }}>           
<div className="portfolio-image ai-video">
  <span>AI VIDEO</span>

  <video
    className="portfolio-card-video"
    autoPlay
    muted
    loop
    playsInline
  >
    <source
      src="/Videos/portfolio-video.mp4"
      type="video/mp4"
    />
  </video>
</div>
    <div className="portfolio-info">
              <h3>Ad on mobile App Clothe fittimg</h3>
              <p>
                A creative AI advertisement showcasing a 3D virtual clothing fitting experience that allows users 
                to visualise how outfits look on their bodies before making a purchase. The concept explores how immersive 3D technology can transform online fashion shopping by making clothing selection more interactive, convenient and engaging.
              </p>
    </div>
</motion.article>
          {/* WEBSITE DESIGN */}
          
          <motion.article
  className="portfolio-card"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            onClick={() =>
              document.getElementById("queenstella-case-study").scrollIntoView({
                behavior: "smooth",
              })
            }
            style={{ cursor: "pointer" }}>
            <div className="portfolio-image website-design">
              <span>WEB DESIGN</span>
              <img
                src="/images/Queenstella-web.png"
                alt="Queen Stella perfume website design"
                className="portfolio-card-image"
              />
            </div>
            <div className="portfolio-info">
              <h3>Queen Stella — Website Design</h3>
              <p>
                An elegant perfume website designed to create
                a refined and engaging shopping experience.
              </p>
            </div>
          </motion.article>
          {/* PRODUCT DESIGN */}   
      <motion.article
  className="portfolio-card"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1, delay: 1.6, ease: "easeOut" }}
        onClick={() =>
          document.getElementById("queenstella-case-study").scrollIntoView({
            behavior: "smooth",
          })
        }
        style={{ cursor: "pointer" }}>
            <div className="portfolio-image product-design">
              <span>PRODUCT DESIGN</span>
              <img
                src="/images/Queenstella-mobile.png"
                alt="Queen Stella mobile app design mockup"
                className="portfolio-card-image"
              />
            </div>
            <div className="portfolio-info">
              <h3>Queen Stella — Mobile App</h3>
              <p>
                A mobile shopping experience with intuitive
                interfaces and thoughtful UI/UX design.
              </p>
            </div>
          </motion.article>

        </div>
      </section>     
<motion.section
  className="case-study section"
  id="queenstella-case-study"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
>
  <p className="eyebrow">FEATURED PROJECT</p>

  <h2>
    QUEEN STELLA <span>CASE STUDY.</span>
  </h2>

    <p className="section-intro">
    Creating an elegant digital shopping experience for a perfume brand.
  </p>

  <div className="case-study-content">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h3>Project Overview</h3>
      <p>
        Queen Stella is a perfume e-commerce website concept
        designed to present fragrances through an elegant,
        visually engaging online shopping experience.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <h3>My Role</h3>
      <p>
        Website Design, UI Design and Visual Design.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: 0.8 }}
    >
      <h3>Design Focus</h3>
      <p>
        Visual hierarchy, product presentation, responsive
        layout and a consistent brand identity.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: 1.1 }}
    >
      <h3>Key Features</h3>
      <p>
        Homepage, product sections, About section,
        testimonials and shopping experience.
      </p>
    </motion.div>

  </div>
  <a
  href="https://asuomafaith.github.io/queenstellaperfumery/"
  target="_blank"
  rel="noopener noreferrer"
  className="gold-button"
>
  View Live Project <ArrowUpRight size={18} />
</a>
</motion.section>
<motion.section
  className="case-study section"
  id="ai-video-case-study"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1.5, ease: "easeOut" }}>  <p className="eyebrow">FEATURED PROJECT</p>
  <h2>
   3D VIRTUAL <span>CLOTHING FITTING.</span>
  </h2>

 <p className="section-intro">
  Showcasing an innovative virtual clothing fitting concept
  through AI-powered advertising and cinematic visual storytelling.
</p>
<h3 className="project-video-title">
  3D Virtual Clothing Fitting – AI Advertisement
</h3>
<div className="ai-case-study-video">
  <video
  controls
  autoPlay
  muted
  loop
  playsInline
  preload="metadata"
  onLoadedData={(e) => e.currentTarget.play()}>
    <source
      src="/Videos/portfolio-video.mp4"
      type="video/mp4"
    />
  </video>
</div>
 
<div className="case-study-content">

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    <h3>Project Overview</h3>
<p>
  An AI-generated advertisement showcasing a 3D virtual
  clothing fitting concept that allows users to visualise
  how outfits look before making a purchase.
</p>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, delay: 0.5 }}
  >
    <h3>My Role</h3>
<p>
  AI Video Creation, Creative Direction, Concept Development
  and Visual Storytelling.
</p>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, delay: 0.8 }}
  >
    <h3>Tools Used</h3>
<p>
  Google Flow, ChatGPT and CapCut.
</p>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, delay: 1.1 }}
  >
    <h3>Creative Focus</h3>
<p>
  3D fashion presentation, virtual try-on technology,
  realistic clothing visuals and cinematic advertising.
</p>
  </motion.div>

</div>
</motion.section>


<motion.section
  className="case-study section"
  id="product-design-projects"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
>
  <p className="eyebrow">03 / PRODUCT DESIGN CASE STUDY</p>

  <h2>
    SMARTFLOW <span>FINANCIAL APP.</span>
  </h2>

  <p className="section-intro">
    Making digital banking more accessible through
    thoughtful design and AI-powered voice assistance.
  </p>

  <div className="case-study-content">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h3>Project Overview</h3>
      <p>
        SmartFlow is a mobile financial app concept designed
        to make everyday banking easier and more accessible
        for adults aged 18 and above.
      </p>
      <p>
        The app focuses on money transfers, savings and
        expense management, supported by an AI voice
        assistant that guides users through important tasks.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h3>The Problem</h3>
      <p>
        From my experience helping people register for
        online accounts, I noticed that some customers
        struggled to read instructions, complete forms
        and navigate digital platforms.
      </p>
      <p>
        Older users may also feel uncertain about trusting
        digital financial services with their money.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <h3>Design Goal</h3>
      <p>
        My goal was to create a simple and accessible
        financial experience that reduces the difficulty
        of using digital banking services.
      </p>
      <p>
        The design prioritises clarity, ease of navigation,
        accessibility and user confidence.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <h3>AI Voice Assistant</h3>
      <p>
        SmartFlow introduces a voice assistant concept
        that welcomes users, reads available options
        aloud and guides them through account registration.
      </p>
      <p>
        Users can respond with voice recordings, allowing
        the assistant to help fill in their details.
        Users can review and confirm their information
        before submission.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <h3>Key Features</h3>
      <p>
        • AI-assisted account registration
      </p>
      <p>
        • Face verification concept
      </p>
      <p>
        • Money transfers and payments
      </p>
      <p>
        • Personal savings management
      </p>
      <p>
        • Expense tracking
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      <h3>My Role & Design Focus</h3>
      <p>
        Product Design, UI Design, UX Design and
        Concept Development.
      </p>
      <p>
        Platform: Mobile Application
      </p>
      <p>
        Industry: Fintech
      </p>
      <p>
        Design focus: Accessibility, simplicity,
        trust and financial inclusion.
      </p>
    </motion.div>

  </div>

<div className="figma-preview">
  <h3>EXPLORE THE SMARTFLOW EXPERIENCE</h3>

  <p className="figma-caption">
    Interact with the prototype to explore the onboarding,
    account access and financial features.
  </p>

  
<iframe
  title="SmartFlow Interactive Prototype"
  src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FM0PPqksb8mY7QVpl0mpx0C%2FUntitled%3Fnode-id%3D136-26%26starting-point-node-id%3D196%3A2%26page-id%3D128%3A8"
  allowFullScreen
></iframe>
</div>

  <div className="case-study-links">
    <a
      href="https://www.figma.com/proto/M0PPqksb8mY7QVpl0mpx0C/Untitled?node-id=136-26&t=XJqtQ8W90DWu1GJY-1&scaling=scale-down&content-scaling=fixed&page-id=128%3A8&starting-point-node-id=196%3A2"
      target="_blank"
      rel="noopener noreferrer"
      
    >
      View SmartFlow in Figma <ArrowUpRight size={16} />
    </a>
  </div>

</motion.section>

<motion.section
  className="case-study section"
  id="queenstella-shop-case-study"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
>
  <p className="eyebrow">04 / PRODUCT DESIGN CASE STUDY</p>

  <h2>
    QUEEN STELLA <span>KITCHEN STORE.</span>
  </h2>

  <p className="section-intro">
    Making kitchen shopping easier through a convenient
    and organised digital shopping experience.
  </p>

  <div className="case-study-content">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h3>Project Overview</h3>
      <p>
        Queen Stella is an e-commerce mobile app concept
        designed for people who want a convenient way
        to discover and purchase kitchen utensils online.
      </p>
      <p>
        The platform serves both everyday household
        shoppers and professional chefs.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h3>Design Goal</h3>
      <p>
        To create a simple and organised shopping
        experience that helps customers find kitchen
        products, explore available options and complete
        their purchases conveniently.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      <h3>Key Features</h3>
      <p>• Product categories and browsing</p>
      <p>• Product search</p>
      <p>• Product details</p>
      <p>• Shopping cart</p>
      <p>• Checkout process</p>
      <p>• Payment method selection</p>
      <p>• Order placement</p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.4 }}
    >
      <h3>My Role & Design Focus</h3>
      <p>
        Product Design, UI Design, UX Design and
        Concept Development.
      </p>
      <p>Platform: Mobile Application</p>
      <p>Industry: E-commerce</p>
      <p>
        Design focus: Convenience, product discovery,
        usability and a smooth shopping journey.
      </p>
    </motion.div>

  </div>

  <div className="figma-preview">
    <h3>EXPLORE THE QUEEN STELLA EXPERIENCE</h3>

    <p className="figma-caption">
      Interact with the prototype to explore the shopping,
      cart and checkout experience.
    </p>

<iframe
  title="Queen Stella Kitchen Store Prototype"
  src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FM0PPqksb8mY7QVpl0mpx0C%2FUntitled%3Fnode-id%3D1779-495%26t%3DRVrUZEbvfQSlxvFe-1%26scaling%3Dscale-down%26content-scaling%3Dfixed%26page-id%3D1706%253A5%26starting-point-node-id%3D1809%253A756"
  allowFullScreen
></iframe>
  </div>

  <div className="case-study-links">
    <a
      href="https://www.figma.com/proto/M0PPqksb8mY7QVpl0mpx0C/Untitled?node-id=1779-495&t=RVrUZEbvfQSlxvFe-1&scaling=scale-down&content-scaling=fixed&page-id=1706%3A5&starting-point-node-id=1809%3A756"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Queen Stella in Figma <ArrowUpRight size={16} />
    </a>
  </div>

</motion.section>

      <motion.section
  className="contact section"
  id="contact"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
>
       <motion.p
  className="eyebrow"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, delay: 0.2 }}
>
  LET'S CREATE SOMETHING</motion.p>
        <motion.h2
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 1, delay: 0.5 }}
>
  HAVE AN IDEA?
  <br />
  <span>LET'S BRING IT TO LIFE.</span>
</motion.h2>
        <motion.a
  href="mailto:asuomafaith@gmail.com"
  className="gold-button"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 1, delay: 1 }}
>
  Contact Me <Mail size={18} />
</motion.a>
      </motion.section>

      <motion.footer
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.5}}
  transition={{ duration: 1.2, ease: "easeOut" }}
>
  <a href="#home" className="logo">
    <span>FAITH</span> ASUOMA
  </a>
  <p>© Asuoma Faith. All rights reserved.</p>

  <div className="social-links">
    <a
  href="https://www.instagram.com/sterlingbella53/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Instagram">
  Instagram
</a>   
<a
  href="https://www.youtube.com/@asuomafaith"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="YouTube">
  YouTube
</a>   
<a
  href="https://www.tiktok.com/@faithbella531"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="TikTok">
  TikTok
</a>
  </div>
</motion.footer>
    </main>
  );
}

export default App;

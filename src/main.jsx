const Icon = ({ children }) => <span className="ui-icon" aria-hidden="true">{children}</span>;
const Instagram = () => <Icon>◎</Icon>;
const Facebook = () => <Icon>f</Icon>;
const Search = () => <Icon>⌕</Icon>;
const ShoppingBag = () => <Icon>♧</Icon>;
const Play = () => <Icon>▶</Icon>;
const Sparkles = () => <Icon>✦</Icon>;
const Leaf = () => <Icon>♢</Icon>;
const Heart = () => <Icon>♡</Icon>;

const A = "https://www.figma.com/api/mcp/asset/";
const assets = {
  hero: A + "d2814a38-0a94-43c2-b608-bd8ff4aad7ee",
  logo: A + "5662b499-7d9b-4356-b518-fc002c66f477",
  makeup: A + "05266d53-9f10-4ed1-bbeb-36ef4606d226",
  hair: A + "16ce7545-569e-47f3-b423-74322f2da860",
  nails: A + "3c0ed923-5fb3-4897-8c52-25968a29e1e8",
  cosmetic: A + "f2773ed3-cb4e-4fa5-af85-132a82d8941a",
  price: A + "698b01bb-4619-46fa-9485-fbec640b30f2",
  client: A + "728912cc-20e7-4c14-bfda-4ddebed809b6",
};
const services = [
  ["make up", "makeup"],
  ["hair styling", "hair"],
  ["nail care", "nails"],
  ["cosmetology", "cosmetic"],
];
const prices = [
  ["Nail care", "$25"],
  ["Hair Styling", "$30"],
  ["Make up", "$50"],
  ["Cosmetology", "$30"],
  ["SPA procedures", "$40"],
];

function Lotus({ small = false }) {
  return (
    <img
      className={small ? "lotus small" : "lotus"}
      src={assets.logo}
      alt="Lotus"
    />
  );
}
function Header() {
  return (
    <>
      <div className="promo">
        ♨ &nbsp; ONLY THIS MONTH 20% DISCOUNT ON ALL SERVICES &nbsp; ♨
      </div>
      <header>
        <div className="social">
          <Facebook />
          <Instagram />
        </div>
        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <Lotus small />
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <div className="actions">
          <ShoppingBag />
          <Search />
        </div>
      </header>
    </>
  );
}
function SectionTitle({ children, sub }) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}
function App() {
  return (
    <main id="home">
      <Header />
      <section className="hero">
        <div className="brand">
          <Lotus />
          <h1>Beauty Salon</h1>
        </div>
        <img src={assets.hero} alt="Beauty treatment" />
      </section>
      <section className="services" id="services">
        <SectionTitle sub="Eleifend arcu non lorem justo in tempus purus gravida. Est tortor egestas sed feugiat elementum. Viverra nulla amet a ultrices massa dui. Tortor est purus morbi vitae arcu suspendisse amet.">
          Elegance comes from being as beautiful inside as outside
        </SectionTitle>
        <div className="service-grid">
          {services.map(([name, key], i) => (
            <article
              className="service-card"
              key={name}
              style={{
                backgroundImage: `linear-gradient(0deg,rgba(32,0,0,.35),transparent),url(${assets[key]})`,
              }}
            >
              <span>{["✎", "♢", "♧", "▱"][i]}</span>
              <h3>{name}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="prices" id="about">
        <div className="price-image">
          <img src={assets.price} />
        </div>
        <div className="price-list">
          <h2>Treatments and prices</h2>
          <p>Velit in dui dictum arcu felis tempor in feugiat in mauris...</p>
          {prices.map(([n, p]) => (
            <div className="price-row" key={n}>
              <b>{n}</b>
              <i />
              <small>from</small>
              <strong>{p}</strong>
            </div>
          ))}
          <a href="#services">View all</a>
        </div>
      </section>
      <section className="testimonials">
        <SectionTitle sub="Eleifend arcu non lorem justo in tempus purus gravida tortor egestas sed feugiat elementum">
          Testimonials
        </SectionTitle>
        <div className="testimonial">
          <div className="quote open">“</div>
          <img src={assets.client} />
          <div>
            <h3>
              Michaela Hayden <small>Happy client</small>
            </h3>
            <p>
              Quis euismod eu eleifend tristique. Rutrum eget turpis semper
              risus aliquam imperdiet amet. Quam bibendum ut eu sodales viverra
              adipiscing viverra lorem elit. Scelerisque auctor suspendisse ut
              et mauris dui ipsum.
            </p>
          </div>
          <div className="quote close">”</div>
        </div>
      </section>
      <section className="video">
        <img src={assets.hero} />
        <button aria-label="Play video">
          <Play />
        </button>
      </section>
      <section className="benefits">
        {[
          [Heart, "Professional Care"],
          [Sparkles, "Premium brands"],
          [Leaf, "Natural cosmetic"],
        ].map(([Icon, t]) => (
          <div key={t}>
            <Icon />
            <h3>{t}</h3>
            <p>Eleifend arcu non lorem justo in tempus purus gravida.</p>
          </div>
        ))}
      </section>
      <section className="shop">
        <SectionTitle sub="Eleifend arcu non lorem justo in tempus purus gravida. Est tortor egestas sed feugiat elementum.">
          Our shop
        </SectionTitle>
        <div className="product-grid">
          {services.map(([name, key], i) => (
            <article key={name}>
              <img src={assets[key]} />
              <h3>
                {
                  [
                    "Silk finish lipstick",
                    "Natural face cream",
                    "Volume mascara",
                    "Nail polish",
                  ][i]
                }
              </h3>
              <p>${[24, 38, 29, 18][i]}.00</p>
            </article>
          ))}
        </div>
      </section>
      <section className="instagram">
        <SectionTitle sub="Viverra nulla amet a ultrices massa dui. Tortor est purus morbi vitae arcu suspendisse amet.">
          Follow our Instagram
        </SectionTitle>
        <div>
          {[...services, ...services, services[0], services[1]].map(
            ([n, k], i) => (
              <img key={i} src={assets[k]} alt={n} />
            ),
          )}
        </div>
      </section>
      <footer id="contact">
        <Lotus />
        <h2>Beauty Salon</h2>
        <p>
          Est tortor egestas sed feugiat elementum. Viverra nulla amet a
          ultrices massa dui.
        </p>
        <div>
          <Facebook />
          <Instagram />
        </div>
        <small>
          © Copyright Beauty Salon 2026. Design inspired by Figma.guru
        </small>
      </footer>
    </main>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);

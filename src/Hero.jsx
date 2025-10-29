import heroImg from './assets/hero.svg'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            3 wolf moon woke umami praxis try-hard prism, raw denim blue bottle
            leggings deep v. Wayfarers four loko pickled letterpress cliche yes
            plz, organic photo booth shoreditch. Yes plz keffiyeh narwhal
            gastropub DSA. Hot chicken roof party same keytar big mood man
            braid. Organic drinking vinegar listicle bitters, 3 wolf moon hella
            narwhal yr art party normcore.
          </p>
        </div>
        <div className="img-container">
          <img src={heroImg} alt="woman and the browser" className="img" />
        </div>
      </div>
    </section>
  )
}

export default Hero

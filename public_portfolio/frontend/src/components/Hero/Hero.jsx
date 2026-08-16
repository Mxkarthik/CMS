function Hero({ heroRef }) {
  return (
    <section
      ref={heroRef}
      aria-label="NSK ETECH introduction"
      className="flex min-h-screen w-full items-center justify-center bg-[#101010] px-6 text-center text-white"
    >
      <h1 className="max-w-4xl text-4xl font-light tracking-[-0.035em] sm:text-5xl md:text-7xl">
        Building Tomorrow With Excellence
      </h1>
    </section>
  )
}

export default Hero

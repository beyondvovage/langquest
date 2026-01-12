export function AboutSection() {
  return (
    <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About me">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">About</h2>
      </div>
      <div className="space-y-4 text-muted-foreground">
        <p className="leading-relaxed">
          I'm a bilingual{" "}
          <span className="text-foreground font-medium">Learning Experience & Training Content Specialist</span> with
          over 10 years of experience across Beijing and Shanghai, specializing in curriculum design, digital learning,
          and large-scale training programs.
        </p>
        <p className="leading-relaxed">
          My journey has taken me from <span className="text-foreground font-medium">classroom teaching</span> to{" "}
          <span className="text-foreground font-medium">education product management</span>, giving me a unique
          perspective on how technology can enhance learning outcomes. I've designed blended learning experiences,
          developed digital training materials, and facilitated hundreds of sessions for diverse audiences.
        </p>
        <p className="leading-relaxed">
          Fluent in both <span className="text-foreground font-medium">Standard English and Mandarin</span>, I'm
          comfortable presenting and engaging with cross-cultural audiences. Currently pursuing my Master of Education
          at NTU Singapore, I'm based in Singapore and open to part-time roles that leverage my expertise in learning
          design and facilitation.
        </p>
      </div>
    </section>
  )
}

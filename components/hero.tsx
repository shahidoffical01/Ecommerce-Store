export default function Hero() {
  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-accent text-sm font-medium">New Collection</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif text-balance leading-tight text-foreground">
              Optimal organization meets exquisite design
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Transform your space into a functional work of art with our curated collection of premium home storage
              solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition">
                Shop Now
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition">
                Learn More
              </button>
            </div>
          </div>

          <div className="relative bg-secondary rounded-lg aspect-square overflow-hidden">
            <img
              src="/luxury-modern-storage-furniture.jpg"
              alt="Premium storage furniture"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

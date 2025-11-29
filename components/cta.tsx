export default function CTA() {
  return (
    <section className="bg-primary py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-serif text-primary-foreground text-balance">
          Ready to transform your space?
        </h2>
        <p className="text-lg text-primary-foreground/80 leading-relaxed">
          Join thousands of customers who've discovered the perfect blend of style and functionality.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button className="px-8 py-3 bg-primary-foreground text-primary rounded-full font-medium hover:opacity-90 transition">
            Start Shopping
          </button>
          <button className="px-8 py-3 border-2 border-primary-foreground text-primary-foreground rounded-full font-medium hover:bg-primary-foreground hover:text-primary transition">
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  )
}

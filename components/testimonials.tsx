const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Interior Designer",
    image: "/professional-headshot.png",
    text: "These pieces transformed my clients' spaces completely. The quality and design are unmatched.",
  },
  {
    id: 2,
    name: "James Chen",
    role: "Architect",
    image: "/professional-portrait.png",
    text: "I recommend these to all my clients. They combine form and function perfectly.",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Home Stylist",
    image: "/professional-photo.jpg",
    text: "The attention to detail is remarkable. Every piece is a statement.",
  },
]

export default function Testimonials() {
  return (
    <section className="bg-background py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Loved by Professionals</h2>
          <p className="text-lg text-muted-foreground">See what our customers are saying</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-secondary p-8 rounded-lg border border-border space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-medium text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-foreground leading-relaxed italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

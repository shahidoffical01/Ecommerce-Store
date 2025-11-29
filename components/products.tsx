const products = [
  {
    id: 1,
    name: "Classic Cabinet",
    price: "$1,299",
    image: "/wooden-cabinet-furniture-modern.jpg",
    category: "Storage",
  },
  {
    id: 2,
    name: "Wall Shelf System",
    price: "$599",
    image: "/modern-wall-shelving-system.jpg",
    category: "Organization",
  },
  {
    id: 3,
    name: "Corner Wardrobe",
    price: "$1,899",
    image: "/luxury-corner-wardrobe-closet.jpg",
    category: "Wardrobes",
  },
  {
    id: 4,
    name: "Minimalist Rack",
    price: "$399",
    image: "/minimalist-storage-rack.jpg",
    category: "Storage",
  },
]

export default function Products() {
  return (
    <section className="bg-secondary py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Featured Collection</h2>
          <p className="text-lg text-muted-foreground">Handpicked pieces for the modern home</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 bg-background aspect-square">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-300" />
              </div>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{product.category}</p>
                <h3 className="text-lg font-medium text-foreground">{product.name}</h3>
                <p className="text-accent font-semibold">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

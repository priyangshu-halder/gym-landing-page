function GalleryItem({ image, title, large }) {
  return (
    <div
      className={`relative rounded-xl overflow-hidden group ${
        large ? "md:col-span-2 md:row-span-2" : ""
      }`}
    >
      {/* Image */}
      <img
        src={image}
        className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>

      {/* Text */}
      <div className="absolute bottom-4 left-4 text-white text-sm font-medium">
        {title}
      </div>
    </div>
  );
}
export default function GallerySection({
  title,
  subtitle,
  images = [],
}) {
  return (
    <section className="py-20 bg-slate-950 text-white">

      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold">
          {title}
        </h2>
        <p className="text-gray-400 mt-4">
          {subtitle}
        </p>
      </div>

      {/* Grid */}
      <div className="mt-12 max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[200px]">
        
        {images.map((img, i) => (
          <GalleryItem
            key={i}
            image={img.src}
            title={img.title}
            large={img.large}
          />
        ))}

      </div>
    </section>
  );
}
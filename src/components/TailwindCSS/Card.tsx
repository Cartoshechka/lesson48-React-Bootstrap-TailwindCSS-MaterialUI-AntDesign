interface TailwindCardProps {
  title: string
  description: string
  image: string
}

const TailwindCard = ({ title, description, image }: TailwindCardProps) => {
  return (
    <div className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl hover:shadow-teal-500/20 transition-all duration-500 hover:-translate-y-2 border border-slate-100">
      <div className="relative h-56 overflow-hidden group">
        <img
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          src={image}
          alt={title}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-6">
        <h3 className="font-extrabold text-2xl mb-3 text-slate-800 tracking-tight">
          {title}
        </h3>
        <p className="text-slate-600 text-base leading-relaxed mb-6">
          {description}
        </p>

        <div className="flex gap-3 pt-2 border-t border-slate-100">
          <button className="flex-1 bg-pink-50 hover:bg-pink-100 text-pink-600 border border-pink-200 font-bold py-2.5 px-4 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 group">
            <span className="group-hover:scale-125 transition-transform">
              ❤️
            </span>
            <span>Like</span>
          </button>
          <button className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200 font-bold py-2.5 px-4 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 group">
            <span className="group-hover:rotate-45 transition-transform">
              🔗
            </span>
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default TailwindCard

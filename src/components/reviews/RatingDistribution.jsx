function RatingDistribution({ distribution = [] }) {
  return (
    <div className="space-y-3">
      {distribution.map((item) => (
        <div
          key={item.rating}
          className="flex items-center gap-3"
        >
          <span className="w-8 shrink-0 text-sm font-medium text-slate-600">
            {item.rating} star
          </span>

          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-amber-400 transition-all duration-500"
              style={{
                width: `${item.percentage}%`,
              }}
            />
          </div>

          <span className="w-8 shrink-0 text-right text-sm text-slate-500">
            {item.count}
          </span>
        </div>
      ))}
    </div>
  )
}

export default RatingDistribution
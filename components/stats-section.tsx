interface Stat {
  value: string
  label: string
}

interface StatsSectionProps {
  stats: Stat[]
  title?: string
  description?: string
}

export function StatsSection({ stats, title, description }: StatsSectionProps) {
  return (
    <section className="border-y bg-muted/30 py-12 sm:py-16">
      <div className="container mx-auto px-4">
        {(title || description) && (
          <div className="text-center mb-8">
            {title && <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-balance">{title}</h2>}
            {description && (
              <p className="text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">{description}</p>
            )}
          </div>
        )}
        <div className={`grid grid-cols-2 lg:grid-cols-${stats.length} gap-8`}>
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

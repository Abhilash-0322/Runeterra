interface PageHeaderProps {
  title: string;
  subtitle?: string;
  gradient?: string;
}

export default function PageHeader({ title, subtitle, gradient }: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-b ${gradient || "from-lol-blue to-lol-dark"}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(200,155,60,0.1)_0%,_transparent_60%)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient-gold mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </section>
  );
}

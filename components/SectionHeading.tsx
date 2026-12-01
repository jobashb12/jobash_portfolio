export function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <div className="mx-auto mb-10 max-w-4xl md:mb-12">
      <h2 id={id} className="mb-4 text-3xl font-bold md:text-5xl">
        <span className="gradient-text">{children}</span>
      </h2>
      <div className="h-1 w-20 rounded-full bg-accent" />
    </div>
  )
}

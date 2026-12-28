/** Opens every section: a heavy ink rule, the title, and one supporting line. */
export default function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="grid gap-4 border-t-2 border-foreground pt-6 lg:grid-cols-12 lg:gap-8">
      <h2 className="text-3xl leading-[1.08] sm:text-4xl lg:col-span-7 lg:text-[2.75rem]">{title}</h2>
      {description && (
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground lg:col-span-5 lg:pt-2">{description}</p>
      )}
    </div>
  );
}

type SectionContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionContainer({
  children,
  className = 'gap-8',
}: SectionContainerProps) {
  return (
    <section className="p-16">
      <div className={`max-w-300 flex flex-col ${className}`}>{children}</div>
    </section>
  );
}

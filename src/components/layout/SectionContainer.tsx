type SectionContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionContainer({
  children,
  className = 'gap-8',
}: SectionContainerProps) {
  return (
    <section className="p-16 h-screen border-b-3 border-ink">
      <div
        className={`max-w-300 flex flex-col h-full mx-auto w-full ${className}`}
      >
        {children}
      </div>
    </section>
  );
}

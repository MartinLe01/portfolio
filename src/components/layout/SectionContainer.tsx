type SectionContainerProps = {
  children: React.ReactNode;
  className?: string;
  height?: string;
};

export function SectionContainer({
  children,
  className = 'gap-8',
  height,
}: SectionContainerProps) {
  return (
    <section className={`p-16 border-b-3 border-ink ${height}`}>
      <div
        className={`max-w-300 flex flex-col h-full mx-auto w-full ${className}`}
      >
        {children}
      </div>
    </section>
  );
}

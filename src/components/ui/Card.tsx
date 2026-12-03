type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={`bg-cream-tinted p-4 md:p-6 border-3 border-ink shadow-neo-md ${className}`}
    >
      {children}
    </div>
  );
}

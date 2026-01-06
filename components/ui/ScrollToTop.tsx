'use client';

interface ScrollToTopProps {
  className?: string;
  children: React.ReactNode;
}

export default function ScrollToTop({ className, children }: ScrollToTopProps) {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
}

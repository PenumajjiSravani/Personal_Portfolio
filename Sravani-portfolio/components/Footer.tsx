export const Footer = () => {
  return (
    <footer className="py-20 border-t border-border mt-20 text-center px-6">
      <h2 className="mb-12 font-serif text-6xl leading-none tracking-tight text-foreground sm:text-8xl">
        Let&apos;s Build <br />
        <span className="gradient-text">Exceptional.</span>
      </h2>
      <div className="flex justify-center gap-8 mb-16 flex-wrap">
        <a href="#" className="text-sm font-semibold tracking-widest text-muted-foreground transition-colors hover:text-primary">RESUME</a>
        <a href="https://www.linkedin.com/in/penumajjisravani" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold tracking-widest text-muted-foreground transition-colors hover:text-primary">LINKEDIN</a>
        <a href="https://github.com/PenumajjiSravani" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold tracking-widest text-muted-foreground transition-colors hover:text-primary">GITHUB</a>
      </div>
      <p className="text-xs font-medium tracking-widest text-muted-foreground">© 2026 PENUMAJJI SRAVANI. ALL RIGHTS RESERVED.</p>
    </footer>
  );
};

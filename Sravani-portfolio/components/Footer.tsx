export const Footer = () => {
  return (
    <footer className="py-20 border-t border-border mt-20 text-center px-6">
      <h2 className="text-6xl sm:text-8xl font-black mb-12 tracking-tighter leading-none">
        Let&apos;s Build <br />
        <span className="gradient-text">Exceptional.</span>
      </h2>
      <div className="flex justify-center gap-8 mb-16 flex-wrap">
        <a href="#" className="font-black text-sm tracking-widest hover:text-primary transition-colors">RESUME</a>
        <a href="#" className="font-black text-sm tracking-widest hover:text-primary transition-colors">LINKEDIN</a>
        <a href="#" className="font-black text-sm tracking-widest hover:text-primary transition-colors">GITHUB</a>
      </div>
      <p className="text-muted-foreground text-xs font-bold tracking-widest">© 2026 PENUMAJJI SRAVANI. ALL RIGHTS RESERVED.</p>
    </footer>
  );
};

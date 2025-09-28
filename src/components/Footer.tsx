const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              Wilson Santos Silva Filho
            </h3>
            <p className="text-muted-foreground">
              Programador Python • Desenvolvimento • DevOps • Automação
            </p>
          </div>
          
          <div className="border-t border-border/30 pt-6">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} - Desenvolvido com React, TypeScript e Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
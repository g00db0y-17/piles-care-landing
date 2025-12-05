import { Phone, MapPin } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-card shadow-soft sticky top-0 z-40 border-b border-border/50">
      <div className="container py-3">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">P</span>
            </div>
            <span className="font-bold text-lg text-foreground">পাইলস কিউর সেন্টার</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href="tel:09617303030"
              className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone size={16} />
              <span className="font-medium">09617-303030</span>
            </a>
            <span className="hidden sm:inline text-border">|</span>
            <a
              href="tel:01715647234"
              className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone size={16} />
              <span className="font-medium">01715-647234</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

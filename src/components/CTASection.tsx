import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary/95 to-primary/90 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-48 h-48 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-cta rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            আজই সিরিয়াল নিন!
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            বিনা অপারেশনে পাইলস চিকিৎসার জন্য এখনই যোগাযোগ করুন।
            অভিজ্ঞ ডাক্তারের পরামর্শ নিন।
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              variant="cta"
              size="xl"
              className="animate-bounce-subtle"
              onClick={() => window.location.href = "tel:09617303030"}
            >
              <Phone className="mr-2" />
              সিরিয়ালের জন্য এখনই কল করুন
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center text-primary-foreground">
            <a
              href="tel:09617303030"
              className="flex items-center justify-center gap-2 text-xl font-bold hover:text-secondary transition-colors"
            >
              <Phone size={24} />
              09617-303030
            </a>
            <a
              href="tel:01715647234"
              className="flex items-center justify-center gap-2 text-xl font-bold hover:text-secondary transition-colors"
            >
              <Phone size={24} />
              01715-647234
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

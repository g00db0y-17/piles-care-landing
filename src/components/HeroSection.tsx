import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import doctorPhoto from "@/assets/doctor-photo.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-primary/95 to-primary/90 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cta rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            <div className="inline-block bg-secondary/20 text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              🏥 বিশ্বস্ত পাইলস চিকিৎসা কেন্দ্র
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              বিনা অপারেশনে পাইলস চিকিৎসা —{" "}
              <span className="text-secondary">নিরাপদ, দ্রুত ও ব্যথামুক্ত</span> পদ্ধতি!
            </h1>

            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-primary-foreground/20">
              <p className="text-xl md:text-2xl font-semibold text-primary-foreground mb-2">
                ডাঃ এইচ এস এম আব্দুর রব
              </p>
              <p className="text-primary-foreground/90 text-base md:text-lg">
                ডি এইচ এম এস (ঢাকা), এমডি (ডক্টর অব মেডিসিন) কলকাতা
              </p>
              <p className="text-secondary font-semibold text-lg mt-2">
                ৩৭+ বছরের অভিজ্ঞতায় সফলভাবে চিকিৎসা প্রদান
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
              <Button
                variant="hero"
                size="xl"
                className="animate-bounce-subtle"
                onClick={() => window.location.href = "tel:09617303030"}
              >
                <Phone className="mr-2" />
                এখনই সিরিয়াল নিন
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start text-primary-foreground">
              <a
                href="tel:09617303030"
                className="flex items-center gap-2 text-lg hover:text-secondary transition-colors"
              >
                <Phone size={20} />
                <span className="font-semibold">09617-303030</span>
              </a>
              <span className="hidden sm:inline text-primary-foreground/50">|</span>
              <a
                href="tel:01715647234"
                className="flex items-center gap-2 text-lg hover:text-secondary transition-colors"
              >
                <Phone size={20} />
                <span className="font-semibold">01715-647234</span>
              </a>
            </div>
          </div>

          {/* Doctor Photo */}
          <div className="flex-1 flex justify-center lg:justify-end animate-fade-in-up animation-delay-200">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-secondary/30 to-cta/30 rounded-3xl blur-2xl" />
              <div className="relative bg-gradient-to-br from-primary-foreground/20 to-primary-foreground/5 p-2 rounded-3xl">
                <img
                  src={doctorPhoto}
                  alt="ডাঃ এইচ এস এম আব্দুর রব"
                  className="w-64 md:w-80 lg:w-96 h-auto rounded-2xl shadow-elevated object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-secondary text-secondary-foreground px-6 py-3 rounded-xl shadow-elevated">
                <p className="font-bold text-lg">৩৭+ বছর</p>
                <p className="text-sm">অভিজ্ঞতা</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

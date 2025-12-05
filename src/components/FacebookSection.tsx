import { Facebook, ThumbsUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const FacebookSection = () => {
  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="container">
        <div className="max-w-2xl mx-auto animate-fade-in-up">
          <div className="bg-card rounded-2xl p-8 lg:p-10 shadow-card border border-border/50 text-center">
            <div className="w-20 h-20 bg-[#1877f2] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Facebook className="w-10 h-10 text-white" />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              আমাদের ফেসবুক পেইজে যুক্ত হোন
            </h2>
            <p className="text-muted-foreground mb-6">
              সর্বশেষ আপডেট, স্বাস্থ্য টিপস এবং রোগীদের সাফল্যের গল্প জানতে আমাদের পেইজ ফলো করুন
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <a
                href="https://www.facebook.com/pilesbd5"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="default" size="lg" className="bg-[#1877f2] hover:bg-[#1877f2]/90 w-full sm:w-auto">
                  <ThumbsUp className="mr-2" />
                  পেইজ লাইক করুন
                </Button>
              </a>
              <a
                href="https://www.facebook.com/pilesbd5"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Users className="mr-2" />
                  ফলো করুন
                </Button>
              </a>
            </div>

            <p className="text-sm text-muted-foreground">
              🔗 facebook.com/pilesbd5
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacebookSection;

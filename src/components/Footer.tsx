import { Phone, MapPin, Facebook, Clock, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 lg:py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-secondary">
              পাইলস কিউর সেন্টার
            </h3>
            <p className="text-background/70 mb-4">
              বিনা অপারেশনে পাইলস চিকিৎসার বিশ্বস্ত ঠিকানা। ৩৭+ বছরের অভিজ্ঞতা।
            </p>
            <a
              href="https://www.facebook.com/pilesbd5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-background/70 hover:text-secondary transition-colors"
            >
              <Facebook size={20} />
              Facebook Page
            </a>
          </div>

          {/* Jessore Branch */}
          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-secondary" />
              যশোর শাখা
            </h4>
            <p className="text-background/70 mb-2">বঙ্গবাজার, ২য় তলা</p>
            <p className="text-background/70 flex items-center gap-2">
              <Clock size={16} />
              সোম–শুক্র
            </p>
          </div>

          {/* Dhaka Branch */}
          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-secondary" />
              ঢাকা শাখা
            </h4>
            <p className="text-background/70 mb-2">
              ৩৫, শহীদ ফারুক সড়ক, উত্তর যাত্রাবাড়ী
              <br />
              (বাটার শোরুমের পাশে)
            </p>
            <p className="text-background/70 flex items-center gap-2">
              <Clock size={16} />
              শনি–রবি
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Phone size={18} className="text-secondary" />
              যোগাযোগ
            </h4>
            <div className="space-y-3">
              <a
                href="tel:09617303030"
                className="flex items-center gap-2 text-background/70 hover:text-secondary transition-colors"
              >
                <Phone size={16} />
                09617-303030
              </a>
              <a
                href="tel:01715647234"
                className="flex items-center gap-2 text-background/70 hover:text-secondary transition-colors"
              >
                <Phone size={16} />
                01715-647234
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">
              © {new Date().getFullYear()} Piles Cure Center. সর্বস্বত্ব সংরক্ষিত।
            </p>
            <p className="text-background/60 text-sm">
              ডাঃ এইচ এস এম আব্দুর রব | ৩৭+ বছরের অভিজ্ঞতা
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

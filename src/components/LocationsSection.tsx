import { MapPin, Clock, Building } from "lucide-react";

const locations = [
  {
    city: "যশোর শাখা",
    address: "বঙ্গবাজার, ২য় তলা",
    days: "সোম–শুক্র",
    mapUrl: "https://www.google.com/maps?q=Jessore,Bangladesh",
  },
  {
    city: "ঢাকা শাখা",
    address: "৩৫, শহীদ ফারুক সড়ক, উত্তর যাত্রাবাড়ী (বাটার শোরুমের পাশে)",
    days: "শনি–রবি",
    mapUrl: "https://www.google.com/maps?q=Jatrabari,Dhaka,Bangladesh",
  },
];

const LocationsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="inline-block bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            📍 আমাদের অবস্থান
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ক্লিনিক লোকেশন
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            আপনার নিকটস্থ শাখায় আজই যোগাযোগ করুন
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {locations.map((location, index) => (
            <div
              key={location.city}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 border border-border/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Map Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary text-primary-foreground px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-soft"
                  >
                    <MapPin size={20} />
                    Google Map এ দেখুন
                  </a>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent bottom-0 h-16" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                    <Building className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {location.city}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">{location.address}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-secondary flex-shrink-0" />
                    <p className="text-muted-foreground">
                      সেবা দিন: <span className="font-semibold text-foreground">{location.days}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;

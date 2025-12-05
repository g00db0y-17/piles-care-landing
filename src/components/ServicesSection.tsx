import { Activity, Layers, Scissors, Circle, Scan } from "lucide-react";

const services = [
  {
    icon: Activity,
    title: "পাইলস",
    description: "অর্শ রোগের আধুনিক ও কার্যকরী চিকিৎসা বিনা অপারেশনে",
    color: "from-primary to-primary/70",
  },
  {
    icon: Layers,
    title: "ফিস্টুলা",
    description: "ফিস্টুলা বা ভগন্দর রোগের নিরাপদ চিকিৎসা পদ্ধতি",
    color: "from-secondary to-secondary/70",
  },
  {
    icon: Scissors,
    title: "এনাল ফিসার",
    description: "মলদ্বারের ফাটল বা এনাল ফিসারের ব্যথামুক্ত চিকিৎসা",
    color: "from-cta to-cta/70",
  },
  {
    icon: Circle,
    title: "পলিপাস",
    description: "নাক ও গলার পলিপাসের কার্যকর চিকিৎসা সেবা",
    color: "from-primary to-secondary",
  },
  {
    icon: Scan,
    title: "টিউমার",
    description: "বিভিন্ন ধরনের টিউমারের নন-সার্জিক্যাল চিকিৎসা",
    color: "from-cta-urgent to-cta-urgent/70",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-muted/50">
      <div className="container">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            আমাদের সেবা সমূহ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            বিশেষজ্ঞ চিকিৎসা সেবা
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            আমরা বিভিন্ন রোগের আধুনিক চিকিৎসা সেবা প্রদান করে থাকি
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative bg-card rounded-2xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 border border-border/50 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background Gradient */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500`} />
              
              <div className={`relative w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <service.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

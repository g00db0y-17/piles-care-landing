import { Shield, Droplets, Zap, Lock, Heart } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "বিনা অপারেশনে চিকিৎসা",
    description: "পাইলস, ফিস্টুলা, এনাল ফিসার, পলিপাস, টিউমার",
  },
  {
    icon: Droplets,
    title: "কোন রক্তপাত নেই",
    description: "সম্পূর্ণ নিরাপদ ও রক্তপাতমুক্ত পদ্ধতি",
  },
  {
    icon: Zap,
    title: "দ্রুত আরোগ্য",
    description: "অল্প সময়ে সুস্থতা ফিরে পান",
  },
  {
    icon: Heart,
    title: "নন-সার্জিক্যাল পদ্ধতি",
    description: "সম্পূর্ণ সুরক্ষিত ও ব্যথামুক্ত চিকিৎসা",
  },
  {
    icon: Lock,
    title: "গোপনীয় সেবা",
    description: "আপনার তথ্য সম্পূর্ণ গোপনীয় থাকবে",
  },
];

const DoctorIntroSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            কেন আমাদের বেছে নেবেন?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            আধুনিক প্রযুক্তি ও অভিজ্ঞ ডাক্তারের তত্ত্বাবধানে বিনা অপারেশনে পাইলস চিকিৎসা
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group bg-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 border border-border/50 animate-fade-in-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorIntroSection;

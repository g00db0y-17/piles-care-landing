import { Phone } from "lucide-react";

const EmergencyCallButton = () => {
  return (
    <a
      href="tel:09617303030"
      className="fixed bottom-6 right-6 z-50 bg-cta text-cta-foreground p-4 rounded-full shadow-elevated hover:shadow-xl hover:scale-110 transition-all duration-300 pulse-glow"
      aria-label="Emergency Call"
    >
      <Phone className="w-7 h-7" />
    </a>
  );
};

export default EmergencyCallButton;

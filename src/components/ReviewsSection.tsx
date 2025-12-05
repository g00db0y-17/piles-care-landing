import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "মোহাম্মদ করিম",
    age: 45,
    location: "ঢাকা",
    rating: 5,
    review: "দীর্ঘদিন পাইলসে ভুগছিলাম। ডাক্তার সাহেবের চিকিৎসায় মাত্র কয়েক সপ্তাহেই সুস্থ হয়ে গেছি। বিনা অপারেশনে এত ভালো ফলাফল পাব ভাবতেও পারিনি।",
  },
  {
    name: "ফাতেমা বেগম",
    age: 38,
    location: "যশোর",
    rating: 5,
    review: "অত্যন্ত সন্তুষ্ট। ডাক্তার সাহেব খুব যত্ন সহকারে চিকিৎসা করেছেন। কোন ব্যথা ছাড়াই সম্পূর্ণ সুস্থ হয়েছি। সবাইকে এখানে আসতে বলব।",
  },
  {
    name: "আব্দুল হক",
    age: 52,
    location: "খুলনা",
    rating: 5,
    review: "৩৭ বছরের অভিজ্ঞতা সত্যিই অনুভব করা যায়। পুরো চিকিৎসা প্রক্রিয়া খুব স্বচ্ছ ও পেশাদার। ধন্যবাদ ডাক্তার সাহেব।",
  },
  {
    name: "রহিমা খাতুন",
    age: 60,
    location: "ঢাকা",
    rating: 5,
    review: "বয়সের কারণে অপারেশন করতে ভয় পাচ্ছিলাম। এখানে এসে বিনা অপারেশনে চিকিৎসা পেয়ে খুবই খুশি। আল্লাহ ডাক্তার সাহেবকে দীর্ঘজীবী করুন।",
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-muted/50">
      <div className="container">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="inline-block bg-cta/10 text-cta px-4 py-2 rounded-full text-sm font-semibold mb-4">
            ⭐ রোগীদের মতামত
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            সন্তুষ্ট রোগীদের রিভিউ
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            হাজারো রোগী আমাদের চিকিৎসায় সুস্থ হয়েছেন
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="group bg-card rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-elevated transition-all duration-300 border border-border/50 relative overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 w-12 h-12 text-primary/10" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-muted-foreground leading-relaxed mb-6 relative z-10">
                "{review.review}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {review.age} বছর, {review.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;

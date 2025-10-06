import React from "react";

const PricingSection = () => {
  const plans = [
    {
      title: "Starter",
      price: "Free",
      desc: "Perfect for trying out our tools and creating your first few projects.",
      features: [
        "Basic AI Generation",
        "5 Exports / month",
        "Access to Templates",
        "Community Support",
        "Standard Generation Speed",
        "Basic Customization Options",
      ],
      gradient: "from-green-500 to-lime-400",
    },
    {
      title: "Pro",
      price: "$19",
      desc: "Unlock all essential tools and faster generation speed.",
      features: [
        "Unlimited AI Generation",
        "Priority Processing",
        "10 Exports / day",
        "Email Support",
        "Advanced Customization Options",
        "Access to Beta Features",
        "Cloud Project Storage (10GB)",
        "Detailed Usage Analytics",
      ],
      gradient: "from-yellow-400 to-green-500",
      popular: true,
    },
    {
      title: "Enterprise",
      price: "$49",
      desc: "For teams and professionals looking for custom integrations.",
      features: [
        "Unlimited Access",
        "Custom API Access",
        "Dedicated Support",
        "Advanced Tools & Integrations",
        "Team Collaboration Dashboard",
        "Unlimited Cloud Storage",
        "Dedicated Account Manager",
        "Custom Onboarding & Training",
      ],
      gradient: "from-green-500 to-emerald-400",
    },
  ];

  return (
    <section className="w-full py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-16">
      <h2 className="text-4xl sm:text-5xl font-bold text-white text-center">
        Choose Your Plan
      </h2>
      <p className="text-white/60 max-w-xl text-center text-sm sm:text-base">
        Whether you’re just starting or scaling your projects, we’ve got a plan
        that fits your needs.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 items-center justify-center lg:grid-cols-3 sm:gap-8 gap-24 max-w-6xl sm:px-0 px-5 w-full">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`relative p-8 rounded-2xl bg-white/10 backdrop-blur-md flex flex-col justify-between transition-all duration-300 hover:scale-105 hover:bg-white/20 ${
              plan.popular
                ? "border-2 border-yellow-400 shadow-xl scale-110 md:scale-105 md:-translate-y-3"
                : "border border-white/10"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 right-5 px-3 py-1 bg-gradient-to-r from-yellow-400 to-green-500 text-xs font-bold text-black rounded-full">
                Most Popular
              </div>
            )}

            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold text-white">{plan.title}</h3>
              <p className="text-white text-4xl font-extrabold">
                {plan.price}
                <span className="text-white/60 text-sm font-medium">/mo</span>
              </p>
              <p className="text-white/60 text-sm">{plan.desc}</p>
            </div>

            <ul className="mt-6 flex flex-col gap-2">
              {plan.features.map((f, j) => (
                <li
                  key={j}
                  className="text-white/70 text-sm flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-green-400 to-lime-400"></span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              className={`mt-8 py-2 text-white font-semibold rounded-lg bg-gradient-to-r ${plan.gradient} hover:opacity-90`}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;

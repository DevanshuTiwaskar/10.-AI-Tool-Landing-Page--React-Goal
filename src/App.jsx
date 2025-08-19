import React from "react";

export default function App() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white min-h-screen flex flex-col justify-center items-center px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Meet <span className="text-yellow-300">AI Boost</span> 🚀
        </h1>
        <p className="text-lg md:text-xl mb-6 max-w-2xl">
          Your all-in-one AI assistant to supercharge writing, brainstorming, and productivity.
        </p>
        <button className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-yellow-300 transition">
          Try for Free
        </button>
      </section>

      {/* Features */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">✨ Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "AI Writing", desc: "Generate blog posts, emails, and reports instantly." },
            { title: "Smart Chat", desc: "Have natural conversations and get instant insights." },
            { title: "Task Automation", desc: "Automate workflows and save hours of work daily." },
          ].map((feature, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">💰 Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { plan: "Starter", price: "$0", features: ["Basic AI tools", "Limited access", "Email support"] },
            { plan: "Pro", price: "$19/mo", features: ["Full AI suite", "Unlimited access", "Priority support"] },
            { plan: "Enterprise", price: "$49/mo", features: ["Custom solutions", "Team accounts", "Dedicated support"] },
          ].map((tier, i) => (
            <div
              key={i}
              className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition text-center"
            >
              <h3 className="text-2xl font-bold mb-4">{tier.plan}</h3>
              <p className="text-4xl font-bold mb-6">{tier.price}</p>
              <ul className="mb-6 space-y-2">
                {tier.features.map((f, j) => (
                  <li key={j} className="text-gray-600">✅ {f}</li>
                ))}
              </ul>
              <button className="bg-indigo-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-600">
                Choose {tier.plan}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">💬 What Users Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Ananya", text: "AI Boost changed how I write reports. It's like having a co-pilot!" },
            { name: "Ravi", text: "I save hours every week with the automation tools. Totally worth it." },
            { name: "Sofia", text: "The best AI assistant I’ve tried. Simple, powerful, and effective." },
          ].map((t, i) => (
            <div key={i} className="p-6 bg-white rounded-xl shadow-md">
              <p className="italic mb-4">“{t.text}”</p>
              <h4 className="font-semibold">{t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-6 text-center">
        <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
        <form className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-lg flex-1"
          />
          <button className="bg-indigo-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-600">
            Subscribe
          </button>
        </form>
        <p className="mt-6 text-sm">© 2025 AI Boost. All rights reserved.</p>
      </footer>
    </div>
  );
}

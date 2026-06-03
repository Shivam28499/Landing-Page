export default function App() {
  const features = [
    {
      title: "AI Workflows",
      description:
        "Automate repetitive operations and accelerate delivery.",
      size: "large",
    },
    {
      title: "Analytics",
      description:
        "Track product growth and user engagement in real time.",
      size: "small",
    },
    {
      title: "Team Sync",
      description:
        "Keep engineering, design and product aligned.",
      size: "small",
    },
    {
      title: "Launch Dashboard",
      description:
        "Monitor releases, deployments and performance.",
      size: "large",
    },
  ];

  const stats = [
    {
      value: "12M+",
      label: "API Requests",
    },
    {
      value: "99.9%",
      label: "Uptime",
    },
    {
      value: "250+",
      label: "Teams",
    },
    {
      value: "30+",
      label: "Countries",
    },
  ];

  return (
    <div className="bg-white min-h-screen text-black">

      {/* NAVBAR */}

      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center font-bold">
              AI
            </div>

            <span className="font-bold text-lg">
              AI World
            </span>

          </div>

          <div className="hidden md:flex items-center gap-8">

            <a
              href="#features"
              className="text-zinc-600 hover:text-black transition"
            >
              Features
            </a>

            <a
              href="#process"
              className="text-zinc-600 hover:text-black transition"
            >
              Process
            </a>

            <a
              href="#metrics"
              className="text-zinc-600 hover:text-black transition"
            >
              Metrics
            </a>

            <a
              href="#contact"
              className="text-zinc-600 hover:text-black transition"
            >
              Contact
            </a>

          </div>

          <button className="px-5 py-3 rounded-full bg-black text-white hover:scale-105 transition">
            Get Started
          </button>

        </div>
      </nav>

      {/* HERO */}

      <section className="relative overflow-hidden">

        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-indigo-200 rounded-full blur-[140px] opacity-40"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-12">

          <div className="text-center">

            <h1 className="mt-10 text-6xl md:text-8xl font-bold tracking-tight">

              Launch products

              <span className="block bg-linear-to-r from-black to-amber-500 bg-clip-text text-transparent">
                without wasting months
              </span>

            </h1>

            <p className="max-w-3xl mx-auto mt-8 text-xl text-zinc-600 leading-relaxed">
              Design, build and scale modern products from a single
              platform. Faster launches, better collaboration and
              smarter decisions.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

              <button className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
                Start Building
              </button>

              <button className="border border-zinc-300 px-8 py-4 rounded-full hover:bg-zinc-100 transition">
                Watch Demo
              </button>

            </div>

          </div>

          {/* DASHBOARD MOCKUP */}

          <div className="mt-24">

            <div className="bg-black rounded-[40px] p-8 shadow-2xl">

              <div className="flex gap-3 mb-8">

                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>

              </div>

              <div className="grid lg:grid-cols-3 gap-6">

                <div className="bg-zinc-900 rounded-3xl p-6 text-white">

                  <p className="text-zinc-400">
                    Active Users
                  </p>

                  <h2 className="text-5xl font-bold mt-4">
                    124K
                  </h2>

                  <div className="mt-8 h-24 bg-zinc-800 rounded-2xl"></div>

                </div>

                <div className="bg-zinc-900 rounded-3xl p-6 text-white">

                  <p className="text-zinc-400">
                    Revenue
                  </p>

                  <h2 className="text-5xl font-bold mt-4">
                    $1.2M
                  </h2>

                  <div className="mt-8 h-24 bg-zinc-800 rounded-2xl"></div>

                </div>

                <div className="bg-amber-600 rounded-3xl p-6 text-white">

                  <p className="opacity-80">
                    Product Health
                  </p>

                  <h2 className="text-5xl font-bold mt-4">
                    98%
                  </h2>

                  <div className="mt-8 h-24 bg-white/20 rounded-2xl"></div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section
        id="features"
        className="max-w-7xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-20">

          <h2 className="text-5xl font-bold">
            Everything in one place
          </h2>

          <p className="mt-4 text-zinc-600 text-lg">
            Build, collaborate and launch faster.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="md:col-span-2 bg-black text-white rounded-[32px] p-10 min-h-[320px]">

            <div className="text-sm uppercase tracking-wider opacity-70">
              AI
            </div>

            <h3 className="text-4xl font-bold mt-4">
              AI Workflows
            </h3>

            <p className="mt-4 text-zinc-300 max-w-md">
              Automate repetitive operations and free your team
              to focus on building products.
            </p>

            <div className="mt-10 h-32 bg-zinc-800 rounded-3xl"></div>

          </div>

          <div className="bg-zinc-100 rounded-[32px] p-8 min-h-[320px]">

            <h3 className="text-2xl font-bold">
              Analytics
            </h3>

            <p className="mt-3 text-zinc-600">
              Real-time metrics and business insights.
            </p>

            <div className="mt-10 h-40 bg-white rounded-3xl"></div>

          </div>
                    <div className="bg-zinc-100 rounded-[32px] p-8 min-h-[260px]">

            <h3 className="text-2xl font-bold">
              Team Sync
            </h3>

            <p className="mt-3 text-zinc-600">
              Keep design, product and engineering aligned.
            </p>

            <div className="mt-8 flex gap-3">
              <div className="w-12 h-12 rounded-full bg-black"></div>
              <div className="w-12 h-12 rounded-full bg-amber-500"></div>
              <div className="w-12 h-12 rounded-full bg-zinc-400"></div>
            </div>

          </div>

          <div className="md:col-span-2 bg-gradient-to-r from-amber-600 to-amber-400 text-white rounded-[32px] p-10 min-h-[260px]">

            <h3 className="text-4xl font-bold">
              Launch Dashboard
            </h3>

            <p className="mt-4 max-w-lg">
              Monitor releases, deployments, performance and
              growth from one centralized dashboard.
            </p>

            <div className="mt-10 h-24 bg-white/20 rounded-3xl"></div>

          </div>

        </div>

      </section>

      {/* PROCESS */}

      <section
        id="process"
        className="bg-zinc-50 py-24"
      >

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <h2 className="text-5xl font-bold">
              How it works
            </h2>

            <p className="mt-4 text-zinc-600">
              From idea to scale.
            </p>

          </div>

          <div className="grid md:grid-cols-4 gap-8 mt-20">

            {[
              "Discover",
              "Design",
              "Build",
              "Scale",
            ].map((step, index) => (
              <div
                key={step}
                className="bg-white rounded-3xl p-8 border border-zinc-200"
              >

                <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center font-bold text-lg">
                  {index + 1}
                </div>

                <h3 className="text-2xl font-bold mt-6">
                  {step}
                </h3>

                <p className="mt-3 text-zinc-600">
                  Move quickly with a streamlined process.
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* METRICS */}

      <section
        id="metrics"
        className="max-w-7xl mx-auto px-6 py-24"
      >

        <div className="text-center">

          <h2 className="text-5xl font-bold">
            Trusted by growing teams
          </h2>

          <p className="mt-4 text-zinc-600">
            Built for performance and reliability.
          </p>

        </div>

        <div className="grid md:grid-cols-4 gap-6 mt-20">

          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-black text-white rounded-[32px] p-10 text-center"
            >

              <h3 className="text-5xl font-bold">
                {item.value}
              </h3>

              <p className="mt-4 text-zinc-400">
                {item.label}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* TESTIMONIALS */}

      {/* <section className="bg-zinc-50 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center">
            What teams say
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-20">

            <div className="bg-white p-8 rounded-[32px]">
              <p className="text-zinc-600">
                “AI World helped us cut product delivery time
                in half.”
              </p>

              <h4 className="mt-6 font-bold">
                Sarah Johnson
              </h4>

              <p className="text-sm text-zinc-500">
                Product Manager
              </p>
            </div>

            <div className="bg-white p-8 rounded-[32px]">
              <p className="text-zinc-600">
                “The analytics and workflow automation are
                incredible.”
              </p>

              <h4 className="mt-6 font-bold">
                Michael Chen
              </h4>

              <p className="text-sm text-zinc-500">
                Startup Founder
              </p>
            </div>

            <div className="bg-white p-8 rounded-[32px]">
              <p className="text-zinc-600">
                “A modern platform that scales with our team.”
              </p>

              <h4 className="mt-6 font-bold">
                Emily Davis
              </h4>

              <p className="text-sm text-zinc-500">
                Engineering Lead
              </p>
            </div>

          </div>

        </div>

      </section> */}

      {/* CTA */}

      <section className="py-24 px-6">

        <div className="max-w-6xl mx-auto rounded-[40px] bg-black text-white p-16 text-center">

          <h2 className="text-5xl font-bold">
            Ready to launch faster?
          </h2>

          <p className="mt-6 text-zinc-400 max-w-2xl mx-auto">
            Join hundreds of teams building modern digital
            products with LaunchOS.
          </p>

          <button className="mt-10 px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-105 transition">
            Get Started
          </button>

        </div>

      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="max-w-3xl mx-auto px-6 py-24"
      >

        <div className="text-center">

          <h2 className="text-5xl font-bold">
            Let's talk
          </h2>

          <p className="mt-4 text-zinc-600">
            Tell us about your next project.
          </p>

        </div>

        <form className="mt-12 flex flex-col gap-5">

          <input
            type="text"
            placeholder="Your Name"
            className="border border-zinc-300 rounded-2xl p-4 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="border border-zinc-300 rounded-2xl p-4 outline-none"
          />

          <textarea
            rows="6"
            placeholder="Tell us about your project"
            className="border border-zinc-300 rounded-2xl p-4 outline-none"
          />

          <button
            type="submit"
            className="bg-black text-white rounded-2xl py-4 font-semibold"
          >
            Send Message
          </button>

        </form>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-zinc-200 py-8 text-center text-zinc-500">
        © 2026 AI World. All rights reserved.
      </footer>

    </div>
  );
}
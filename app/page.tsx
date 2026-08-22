import Image from "next/image";

export default function Home() {
  return (
    <>
      <nav className="fixed top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="font-semibold">
            Andres Escobar
          </a>

          <div className="flex gap-6 text-sm font-medium">
            <a
              href="#projects"
              className="transition hover:text-zinc-500"
            >
              Projects
            </a>

            <a
              href="#about"
              className="transition hover:text-zinc-500"
            >
              About
            </a>

            <a
              href="#skills"
              className="transition hover:text-zinc-500"
            >
              Skills
            </a>

            <a
              href="#contact"
              className="transition hover:text-zinc-500"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main className="min-h-screen bg-white text-zinc-900">

        <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-32">
  <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
    Business Analytics & Applied Data Science
  </p>

  <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-7xl">
    Turning business data into better decisions.
  </h1>

  <p className="mt-8 max-w-2xl text-xl leading-8 text-zinc-600">
    I combine 10+ years of financial services experience with data
    analytics and machine learning to transform complex data into
    actionable business insights.
  </p>

  <div className="mt-10 flex flex-wrap gap-4">
    <a
      href="#projects"
      className="rounded-full bg-zinc-900 px-7 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:bg-zinc-700"
    >
      View Projects
    </a>

    <a
      href="https://github.com/Andres240989"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-full border border-zinc-300 px-7 py-3 font-medium text-zinc-900 transition hover:-translate-y-0.5 hover:bg-zinc-100"
    >
      GitHub
    </a>
  </div>

  <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-500">
    <span>Python</span>
    <span>SQL</span>
    <span>Power BI</span>
    <span>Machine Learning</span>
    <span>Business Analytics</span>
  </div>
</section>

        <section
          id="projects"
          className="mx-auto w-full max-w-5xl px-6 py-20"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            Selected Work
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Featured Projects
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">

            <article className="rounded-2xl border border-zinc-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <p className="text-sm font-medium text-zinc-500">
                Machine Learning · Classification
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                Customer Churn Classification
              </h3>

              <p className="mt-4 leading-7 text-zinc-600">
                Identifying customers with a high probability of churn to
                support data-driven retention strategies.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
                  Python
                </span>

                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
                  Scikit-learn
                </span>

                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
                  CatBoost
                </span>

                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
                  LightGBM
                </span>
              </div>

              <a
                href="https://github.com/Andres240989/customer-churn-classification"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block font-medium underline underline-offset-4"
              >
                View Project →
              </a>
            </article>

            <article className="rounded-2xl border border-zinc-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <p className="text-sm font-medium text-zinc-500">
                Machine Learning · Regression
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                Car Market Price Prediction
              </h3>

              <p className="mt-4 leading-7 text-zinc-600">
                Estimating vehicle prices to support better buying and
                selling decisions in the automotive market.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
                  Python
                </span>

                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
                  Scikit-learn
                </span>

                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
                  LightGBM
                </span>

                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
                  CatBoost
                </span>
              </div>

              <a
                href="https://github.com/Andres240989/car_market_price"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block font-medium underline underline-offset-4"
              >
                View Project →
              </a>
            </article>
            <article className="rounded-2xl border border-zinc-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
  <p className="text-sm font-medium text-zinc-500">
    Business Analytics · Customer Analytics
  </p>

  <h3 className="mt-3 text-2xl font-semibold">
    Customer Lifetime Value Analysis
  </h3>

  <p className="mt-4 leading-7 text-zinc-600">
    Analyzing customer value, acquisition costs, and channel performance
    to support data-driven marketing and customer retention strategies.
  </p>

  <div className="mt-5 flex flex-wrap gap-2">
    <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
      Python
    </span>

    <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
      Pandas
    </span>

    <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
      Data Analysis
    </span>

    <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
      Customer Analytics
    </span>
  </div>

  <a
    href="https://github.com/Andres240989/customer-lifetime-value_analysis"
    target="_blank"
    rel="noopener noreferrer"
    className="mt-6 inline-block font-medium underline underline-offset-4"
  >
    View Project →
  </a>
</article>

          </div>
        </section>
        <section
  id="about"
  className="mx-auto w-full max-w-5xl px-6 py-20"
>
  <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
    About Me
  </p>

  <div className="mt-6 max-w-3xl">
    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
      Business experience meets data analytics.
    </h2>

    <p className="mt-6 text-lg leading-8 text-zinc-600">
      I am an economist and finance professional with more than 10 years
      of experience in financial services. After a career in banking,
      including leadership and commercial management roles, I transitioned
      into data analytics and applied data science.
    </p>

    <p className="mt-4 text-lg leading-8 text-zinc-600">
      I combine business knowledge with Python, SQL, machine learning and
      data analysis to turn complex information into insights that support
      better business decisions.
    </p>

  </div>
</section>
<section
  id="skills"
  className="mx-auto w-full max-w-5xl px-6 py-20"
>
  <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
    Skills
  </p>

  <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
    Tools & Expertise
  </h2>

  <div className="mt-10 grid gap-6 md:grid-cols-3">

    <article className="rounded-2xl border border-zinc-200 p-6">
      <h3 className="text-xl font-semibold">
        Analytics & Tools
      </h3>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Python
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          SQL
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Power BI
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Excel
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Pandas
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          NumPy
        </span>
      </div>
    </article>

    <article className="rounded-2xl border border-zinc-200 p-6">
      <h3 className="text-xl font-semibold">
        Machine Learning
      </h3>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Scikit-learn
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          CatBoost
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          LightGBM
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Classification
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Regression
        </span>
      </div>
    </article>

    <article className="rounded-2xl border border-zinc-200 p-6">
      <h3 className="text-xl font-semibold">
        Business
      </h3>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Financial Analysis
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          KPI Analysis
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Business Strategy
        </span>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm">
          Data-Driven Decisions
        </span>
      </div>
    </article>

  </div>
</section>
<section
  id="contact"
  className="mx-auto w-full max-w-5xl px-6 py-24"
>
  <div className="rounded-3xl bg-zinc-900 px-8 py-12 text-white sm:px-12">
    <p className="text-sm font-medium uppercase tracking-widest text-zinc-400">
      Contact
    </p>

    <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
      Let&apos;s work together.
    </h2>

    <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
      I&apos;m open to opportunities in business analytics, data analysis
      and data science. Feel free to connect with me.
    </p>

    <div className="mt-8 flex flex-wrap gap-4">
      <a
        href="https://github.com/Andres240989"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-white px-6 py-3 font-medium text-zinc-900 transition hover:bg-zinc-200"
      >
        GitHub
      </a>

      <a
        href="andresescobarv24@gmail.com"
        className="rounded-full border border-zinc-600 px-6 py-3 font-medium transition hover:bg-zinc-800"
      >
        Email Me
      </a>
    </div>
  </div>
</section>

      </main>
    </>
  );
}
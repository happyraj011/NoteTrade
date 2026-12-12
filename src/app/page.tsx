import Image from "next/image";
import Link from "next/link";
import { FaBook } from "react-icons/fa";
import { HiBookOpen, HiDocumentText, HiShieldCheck, HiCurrencyRupee, HiSearch, HiUpload } from "react-icons/hi";

const steps = [
  { icon: HiSearch, title: "Find what you need", text: "Filter textbooks and notes by board and class in seconds." },
  { icon: HiCurrencyRupee, title: "Pay securely", text: "Add items to your cart and check out with Stripe." },
  { icon: HiUpload, title: "Sell your own", text: "Upload your books or toppers' notes and set your price." },
];

export default function Home() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-20 pb-16">
      {/* Hero */}
      <section className="grid items-center gap-10 pt-6 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-semibold text-indigo-600 ring-1 ring-indigo-100">
            <FaBook /> Student book &amp; notes marketplace
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
            Buy, sell and share <span className="brand-text">study material</span>
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Discover the best prices on textbooks and exam notes, or earn by selling yours to students who need them.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link href="/book" className="btn-primary">Browse books</Link>
            <Link href="/notes" className="btn-secondary">Browse notes</Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rotate-3 rounded-3xl bg-indigo-100 blur-sm" />
          <Image
            src="/images/hero.jpg"
            alt="Library shelves full of books"
            width={600}
            height={554}
            priority
            className="h-[360px] w-full rounded-3xl object-cover shadow-2xl md:h-[440px]"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="grid gap-6 md:grid-cols-2">
        {[
          { href: "/book", img: "/images/bookstore.jpg", icon: HiBookOpen, title: "Textbooks", text: "Second-hand and new books for every board and class." },
          { href: "/notes", img: "/images/trending.jpg", icon: HiDocumentText, title: "Notes", text: "Handwritten and topper notes, with certificates." },
        ].map(({ href, img, icon: Icon, title, text }) => (
          <Link key={href} href={href} className="group relative block h-72 overflow-hidden rounded-3xl shadow-lg">
            <Image src={img} alt={title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
            <div className="absolute bottom-0 p-6 text-white">
              <Icon size={28} className="mb-2 text-indigo-200" />
              <h2 className="text-2xl font-bold">{title}</h2>
              <p className="mt-1 text-sm text-slate-200">{text}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-indigo-200 group-hover:underline">Explore →</span>
            </div>
          </Link>
        ))}
      </section>

      {/* How it works */}
      <section>
        <h2 className="text-center text-3xl font-extrabold text-slate-900">How NoteTrade works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="surface p-6 text-center transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Icon size={28} />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-indigo-600">Step {i + 1}</p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-3xl bg-slate-900 p-10 text-center text-white shadow-xl">
        <HiShieldCheck size={36} className="mx-auto text-indigo-200" />
        <h2 className="mt-3 text-3xl font-extrabold">Have books or notes to sell?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">List them in a minute and reach students looking for exactly what you have.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link href="/addBook" className="rounded-xl bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100">Add a book</Link>
          <Link href="/addNotes" className="rounded-xl border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white/10">Add notes</Link>
        </div>
      </section>
    </main>
  );
}

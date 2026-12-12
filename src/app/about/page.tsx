import Image from "next/image";
import Link from "next/link";
import { FaBook, FaUserFriends, FaRegLightbulb } from "react-icons/fa";
import { HiShieldCheck, HiFilter, HiDeviceMobile, HiCursorClick } from "react-icons/hi";

export const metadata = {
  title: "About - NoteTrade",
  description: "NoteTrade makes textbooks and study notes affordable and easy to share.",
};

const pillars = [
  { icon: FaBook, title: "Explore books & notes", text: "Browse textbooks and study notes listed by students, filtered by board and class." },
  { icon: FaUserFriends, title: "Join the community", text: "Sell what you no longer need and help other students succeed." },
  { icon: FaRegLightbulb, title: "Boost your learning", text: "Get the right material at an affordable price and stay ahead of the syllabus." },
];

const reasons = [
  { icon: HiShieldCheck, title: "Secure payments", text: "Checkout is handled by Stripe, so your card details never touch our servers." },
  { icon: HiFilter, title: "Find it fast", text: "Filter by board and class to get to the exact material you need." },
  { icon: HiDeviceMobile, title: "Works on any device", text: "A responsive layout that feels right on phones, tablets and laptops." },
  { icon: HiCursorClick, title: "Simple to sell", text: "Upload a cover, write a description, set a price, and you are live." },
];

export default function About() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-20 pb-16">
      {/* Hero */}
      <section className="relative mt-2 overflow-hidden rounded-3xl shadow-xl">
        <Image
          src="/images/bookstore.jpg"
          alt="Shelves of books"
          width={1000}
          height={667}
          priority
          className="h-[360px] w-full object-cover md:h-[420px]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/60 to-slate-900/20" />
        <div className="absolute inset-0 flex flex-col justify-center px-8 text-white md:px-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200">About us</p>
          <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight md:text-5xl">
            Knowledge should be easy to <span className="text-indigo-200">share</span>
          </h1>
          <p className="mt-4 max-w-lg text-slate-200">
            NoteTrade is the simple way for students to buy and sell textbooks and study notes.
          </p>
          <div className="mt-6">
            <Link href="/book" className="btn-primary">Get started</Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold text-slate-900">Our <span className="brand-text">mission</span></h2>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          We believe good study material should not be out of reach. Every year, perfectly useful books and
          well-made notes sit unused on shelves while other students search for them. NoteTrade connects the two,
          making learning resources available to everyone, everywhere, at a fair price.
        </p>
      </section>

      {/* Pillars */}
      <section className="grid gap-6 md:grid-cols-3">
        {pillars.map(({ icon: Icon, title, text }) => (
          <div key={title} className="surface p-7 text-center transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Icon size={26} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
          </div>
        ))}
      </section>

      {/* Why NoteTrade */}
      <section>
        <h2 className="text-center text-3xl font-extrabold text-slate-900">Why NoteTrade?</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="surface flex gap-4 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-3xl bg-slate-900 p-10 text-center text-white shadow-xl">
        <h2 className="text-3xl font-extrabold">Ready to explore?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">
          Find your next book or notes today, or list your own and start earning.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link href="/notes" className="rounded-xl bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100">Browse notes</Link>
          <Link href="/addBook" className="rounded-xl border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white/10">Sell a book</Link>
        </div>
      </section>
    </main>
  );
}

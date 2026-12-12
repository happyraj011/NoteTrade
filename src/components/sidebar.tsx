"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiHome, HiBookOpen, HiDocumentText, HiPlusCircle, HiCollection, HiShoppingCart, HiUser } from "react-icons/hi";
import type { IconType } from "react-icons";

const sections: { title: string; links: { href: string; label: string; icon: IconType }[] }[] = [
  {
    title: "Browse",
    links: [
      { href: "/", label: "Home", icon: HiHome },
      { href: "/book", label: "Books", icon: HiBookOpen },
      { href: "/notes", label: "Notes", icon: HiDocumentText },
    ],
  },
  {
    title: "Sell",
    links: [
      { href: "/addBook", label: "Add Book", icon: HiPlusCircle },
      { href: "/addNotes", label: "Add Notes", icon: HiPlusCircle },
    ],
  },
  {
    title: "My account",
    links: [
      { href: "/ownBook", label: "My Books", icon: HiCollection },
      { href: "/ownNotes", label: "My Notes", icon: HiCollection },
      { href: "/addToCart", label: "Cart", icon: HiShoppingCart },
      { href: "/profile", label: "Profile", icon: HiUser },
    ],
  },
];

export default function DashBoard() {
  const pathname = usePathname();
  if (pathname === "/login" || pathname === "/sign-up") return null;

  return (
    <aside className="hidden lg:block w-60 shrink-0 border-r border-slate-200 bg-white">
      <nav className="sticky top-0 space-y-6 p-4" aria-label="Main navigation">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">{section.title}</p>
            <ul className="space-y-1">
              {section.links.map(({ href, label, icon: Icon }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        active
                          ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon size={20} className={active ? "text-indigo-600" : "text-slate-400"} />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}

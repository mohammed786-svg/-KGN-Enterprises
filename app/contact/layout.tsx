import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | KGN Enterprises Vaitakwadi",
  description:
    "Contact KGN Enterprises — Owner Mr. Hussainsab Gokak. Mobile +91 99015 24019. Email Kgnenterprises786@gmail.com. Turkewadi Phata, Vaitakwadi, Kolhapur.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

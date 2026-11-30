import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Let's Go — Discover New Places",
  description: "World's best selection of the most popular travel destinations",
};

export default function TravelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="travel-landing">
      {children}
    </div>
  );
}

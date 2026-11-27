import { Instrument_Sans } from "next/font/google";
import "@/app/chaitanya.css";
import { Footer } from "./footer";
import { Header } from "./header";

const sans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
});

export function SiteFrame({
  children,
  narrow = false,
}: {
  children: React.ReactNode;
  narrow?: boolean;
}) {
  return (
    <div className={`cr ${sans.className}`}>
      <Header />
      {children}
      <Footer narrow={narrow} />
    </div>
  );
}

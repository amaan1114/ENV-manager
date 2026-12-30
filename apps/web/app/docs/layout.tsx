import { SiteFooter } from "../../components/landing/SiteFooter";
import { SiteNav } from "../../components/landing/SiteNav";
import "../landing.css";
import "./docs.css";

export default function DocsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="site">
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

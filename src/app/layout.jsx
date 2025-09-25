
import "./globals.css";
import NextTopLoader from 'nextjs-toploader';
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";
export async function generateMetadata(){
    return {
        title: "Home",
    }
}
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
         <NextTopLoader />
         <SiteNavbar/>
            {children}
          <SiteFooter/>
      </body>
    </html>
  );
}

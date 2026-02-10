import { getDictionary } from "@/dictionaries";
import HeroSection from "@/components/sections/HeroSection";
import Navbar from "@/components/ui/Navbar";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TeamSection from "@/components/sections/TeamSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/ui/Footer";

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'ar' }];
}

export default async function Home({ params }: { params: { lang: 'en' | 'ar' } }) {
  // انتظر params أولاً في Next.js 15+ 
  const { lang } = await params;
  const dict = getDictionary(lang);

  return (
    <main>
      {/* إضافة Navbar هنا */}
      <Navbar dict={dict} lang={lang} />

      <HeroSection dict={dict.hero} lang={lang} />
      <AboutSection dict={dict.about} lang={lang} />
      <ServicesSection dict={dict.services} lang={lang} />
      <TeamSection dict={dict.team} lang={lang} />
      <ContactSection dict={dict.contact} lang={lang} />
      <Footer dict={dict.footer} lang={lang} />


      {/* هنا ستضيفي باقي الأقسام لاحقاً بنفس الطريقة */}
    </main>
  );
}
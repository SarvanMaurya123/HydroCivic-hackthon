import HeroSection from "@/components/home/hero/page";
import HowItWorks from "@/components/home/howitworks/page";
import OurImpact from "@/components/home/ourimpact/page";
import RecentReports from "@/components/home/recentreports/page";
import CallToAction from "@/components/home/cta/page";
import UserCard from "@/components/home/usercard/page";
import GiftsSection from "@/components/home/gifts/page";

export default function Home() {
  return (
    <>
      <div>
        <HeroSection />

      </div>
      <div>
        <HowItWorks />
      </div>
      <div>
        <RecentReports />
      </div>
      <div>
        <UserCard />
      </div>
      <div>
        <GiftsSection />
      </div>
      <div>
        <OurImpact />
      </div>
      <div>
        <CallToAction />
      </div>
    </>
  );
}

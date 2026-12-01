import { FooterScene } from "@/components/landing/footer-scene";
import { HackathonCounter } from "@/components/landing/hackathon-counter";
import { hackathonWins } from "@/config/site-client";

export function Footer() {
  return (
    <FooterScene>
      <HackathonCounter wins={hackathonWins} />
    </FooterScene>
  );
}

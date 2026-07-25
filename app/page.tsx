import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Countdown from "../components/Countdown";
import Location from "../components/Location";
import Wishlist from "../components/Wishlist";
import RSVP from "../components/RSVP";
import Closing from "../components/Closing";

// Faz a contagem ser recalculada a cada abertura/atualização da página.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Countdown />
      <Location />
      <Wishlist />
      <RSVP />
      <Closing />
    </main>
  );
}

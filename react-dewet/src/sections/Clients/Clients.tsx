import Testimonials from "./Testimonials";
import ClientLogoSlider from "./ClientLogoSlider";
import { useClients, useTestimonials } from "../../hooks/useSiteContent";
import "./Clients.css";

export default function Clients() {
  const testimonials = useTestimonials();
  const clients = useClients();

  if (!testimonials?.length && !clients?.length) return null;

  return (
    <section id="testimonials" className="clients-section">
      {!!testimonials?.length && <Testimonials items={testimonials} />}
      {!!clients?.length && <ClientLogoSlider clients={clients} />}
    </section>
  );
}

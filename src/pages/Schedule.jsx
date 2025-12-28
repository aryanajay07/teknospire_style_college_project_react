import { useNavigate } from "react-router-dom";
import Container from "../components/Container.jsx";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import { contact } from "../data/content.js";

export default function Schedule() {
  const navigate = useNavigate();

  const handleBooking = () => {
    const bookingUrl = import.meta.env.VITE_BOOKING_URL;
    if (bookingUrl) {
      window.open(bookingUrl, "_blank");
    } else {
      // Navigate to contact or show form
      navigate("/contact");
    }
  };

  return (
    <main>
      <Section title="Schedule a Meeting" subtitle="Let's discuss how we can help your business grow" bgColor="bg-teal-50">
        <Container className="max-w-2xl mx-auto text-center">
          <p className="body mb-8">
            Ready to take your business to the next level? Schedule a meeting with our experts to explore tailored solutions for your needs.
          </p>
          <div className="space-y-4">
            <Button variant="primary" onClick={handleBooking} className="px-8 py-3">
              Book a Meeting
            </Button>
            <p className="body-small text-gray-600">
              Or contact us directly at <a href={`mailto:${contact.email}`} className="text-teal-600 hover:underline">{contact.email}</a> or <a href={`tel:${contact.phone}`} className="text-teal-600 hover:underline">{contact.phone}</a>
            </p>
          </div>
        </Container>
      </Section>
    </main>
  );
}
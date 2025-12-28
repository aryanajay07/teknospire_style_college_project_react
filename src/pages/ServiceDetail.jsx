import { useParams, Link } from "react-router-dom";
import Container from "../components/Container.jsx";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import { servicesData, contact } from "../data/content.js";

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const service = servicesData.find(s => s.id === serviceId);

  if (!service) {
    return (
      <main>
        <Section title="Service Not Found" bgColor="bg-white">
          <Container className="text-center">
            <p className="body mb-4">The service you're looking for doesn't exist.</p>
            <Link to="/services">
              <Button variant="primary">Back to Services</Button>
            </Link>
          </Container>
        </Section>
      </main>
    );
  }

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-64 bg-gradient-to-r from-teal-500 to-green-500 flex items-center">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <Container className="relative text-white">
          <nav className="text-sm mb-4">
            <Link to="/" className="hover:underline">Home</Link> / <Link to="/services" className="hover:underline">Services</Link> / <span>{service.title}</span>
          </nav>
          <h1 className="heading-1">{service.title}</h1>
        </Container>
      </section>

      {/* Content */}
      <Section bgColor="bg-white">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="heading-3 mb-4">Overview</h2>
              <p className="body mb-6">{service.longDescription}</p>
              <h3 className="heading-4 mb-4">Key Features</h3>
              <ul className="list-disc list-inside body space-y-2">
                <li>Customized solutions tailored to your needs</li>
                <li>Expert team with years of experience</li>
                <li>Cutting-edge technology implementation</li>
                <li>Ongoing support and maintenance</li>
              </ul>
            </div>
            <div className="lg:col-span-1">
              <div className="card sticky top-24">
                <h3 className="heading-4 mb-4">Quick Contact</h3>
                <p className="body-small mb-4">Ready to get started? Contact us today for a free consultation.</p>
                <div className="space-y-3 mb-6">
                  <div>
                    <div className="font-semibold">Email</div>
                    <a href={`mailto:${contact.email}`} className="text-teal-600 hover:underline">{contact.email}</a>
                  </div>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <a href={`tel:${contact.phone}`} className="text-teal-600 hover:underline">{contact.phone}</a>
                  </div>
                </div>
                <Link to="/contact">
                  <Button variant="primary" className="w-full">Get in Touch</Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
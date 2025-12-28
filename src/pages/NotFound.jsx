import { Link } from "react-router-dom";
import Container from "../components/Container.jsx";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";

export default function NotFound() {
  return (
    <main>
      <Section title="404 - Page Not Found" bgColor="bg-white">
        <Container className="text-center">
          <p className="body mb-4">The page you're looking for doesn't exist.</p>
          <Link to="/">
            <Button variant="primary">Go Home</Button>
          </Link>
        </Container>
      </Section>
    </main>
  );
}
import { Link } from "react-router-dom";
import Container from "./Container.jsx";
import { footer } from "../data/content.js";

function Column({ title, items, links }) {
  return (
    <div>
      <div className="font-semibold">{title}</div>
      <ul className="mt-2 space-y-1 text-sm text-neutral-700">
        {items.map((x, i) => (
          <li key={x}>
            {links && links[i] ? (
              <Link to={links[i]} className="hover:underline">{x}</Link>
            ) : (
              <a href="#" className="hover:underline">{x}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-gray-900 text-white">
      <Container className="py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <Column title="Company" items={["About Us", "Meet Our Team", "Projects", "Contact Us", "Blog"]} links={["/about", "/about", "/portfolio", "/contact", "/blogs"]} />
          <Column title="About Us" items={["Meet Our Team", "Projects"]} links={["/about", "/portfolio"]} />
          <Column title="Contact Us" items={["Blog"]} links={["/blogs"]} />
          <Column title="Our Core Services" items={footer.services} />
        </div>

        <div className="mt-12 text-center text-sm text-gray-400">
          {footer.blog[0]}
        </div>
        <div className="mt-2 text-center text-sm text-gray-400">
          {footer.copyright}
        </div>
      </Container>
    </footer>
  );
}

import Section from "../components/Section.jsx";
import { about } from "../data/content.js";

export default function About() {
  return (
    <main>
      <Section title="About Us">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-neutral-700 text-lg mb-8">{about.desc}</p>
          <p className="text-neutral-700 mb-8">{about.mission}</p>
          <p className="text-neutral-700">{about.vision}</p>
        </div>
      </Section>

      <Section title="Meet Our Team">
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {about.team.map((m) => (
            <div key={m.name} className="bg-white p-6 rounded-2xl shadow-sm border text-center">
              <div className="text-xl font-semibold text-gray-900">{m.name}</div>
              <div className="text-sm text-neutral-600 mt-2">{m.role}</div>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

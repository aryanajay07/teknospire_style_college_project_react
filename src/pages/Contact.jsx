import { useState } from "react";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import { contact } from "../data/content.js";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    contactNumber: "",
    email: "",
    message: "",
  });

  function update(key, value) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    alert("Message sent!");
  }

  return (
    <main>
      <Section title={contact.headline} subtitle={contact.sub}>
        <div className="grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-sm border">
            <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div>
                <div className="font-semibold text-gray-900">Email</div>
                <p className="text-sm text-neutral-700 mt-1">{contact.email}</p>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Phone</div>
                <p className="text-sm text-neutral-700 mt-1">{contact.phone}</p>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Address</div>
                <p className="text-sm text-neutral-700 mt-1">{contact.address}</p>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="bg-white p-8 rounded-2xl shadow-sm border">
            <div className="grid gap-4">
              <Field label="Name">
                <input
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="Your name"
                />
              </Field>

              <Field label="Contact Number">
                <input
                  value={form.contactNumber}
                  onChange={(e) => update("contactNumber", e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="Your contact number"
                />
              </Field>

              <Field label="Email">
                <input
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="name@example.com"
                  type="email"
                />
              </Field>

              <Field label="Message">
                <textarea
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  rows={4}
                  placeholder="Write your message..."
                />
              </Field>
            </div>

            <div className="mt-6">
              <Button type="submit">Send Message</Button>
            </div>
          </form>
        </div>
      </Section>

      <Section title="Our Location">
        <div className="bg-white p-8 rounded-2xl shadow-sm border max-w-4xl mx-auto text-center">
          <h3 className="text-xl font-semibold mb-4">Find Us Here</h3>
          <p className="text-neutral-700">{contact.address}</p>
        </div>
      </Section>
    </main>
  );
}

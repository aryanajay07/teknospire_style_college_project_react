import { contact, socialLinks } from "../data/content.js";

export default function InfoBar() {
  return (
    <div className="bg-teal-600 text-white py-2 text-sm">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-6">
          <div className="flex items-center space-x-2">
            <span>📧</span>
            <a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a>
          </div>
          <div className="flex items-center space-x-2">
            <span>📞</span>
            <a href={`tel:${contact.phone}`} className="hover:underline">{contact.phone}</a>
          </div>
          <div className="flex items-center space-x-2">
            <span>📍</span>
            <span>{contact.address}</span>
          </div>
        </div>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:opacity-75">📘</a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:opacity-75">💼</a>
          <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="hover:opacity-75">📺</a>
        </div>
      </div>
    </div>
  );
}
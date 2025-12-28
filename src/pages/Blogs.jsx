import { useState } from "react";
import { Link } from "react-router-dom";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import { blogsData } from "../data/content.js";

function BlogCard({ blog }) {
  return (
    <Link to={`/blogs/${blog.slug}`} className="block">
      <div className="card h-full flex flex-col hover:shadow-lg transition-shadow cursor-pointer">
        <div className="aspect-video bg-gray-200 rounded-t-lg mb-4"></div>
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <span>{blog.date}</span>
          <span className="mx-2">•</span>
          <span>{blog.readingTime}</span>
        </div>
        <h3 className="heading-4 text-gray-900 mb-2">{blog.title}</h3>
        <p className="body flex-grow">{blog.excerpt}</p>
        <Button variant="link" className="text-teal-600 hover:text-teal-700 mt-4">Read More</Button>
      </div>
    </Link>
  );
}

function Carousel({ items, itemsPerView = 3 }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, items.length - itemsPerView));
  };

  const prev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const visibleItems = items.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <div className="relative">
      <div className="flex space-x-4">
        {visibleItems.map((item, index) => (
          <div key={currentIndex + index} className="flex-1">
            <BlogCard blog={item} />
          </div>
        ))}
      </div>
      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 focus:ring-2 focus:ring-teal-500 disabled:opacity-50"
        disabled={currentIndex === 0}
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 focus:ring-2 focus:ring-teal-500 disabled:opacity-50"
        disabled={currentIndex >= items.length - itemsPerView}
      >
        ›
      </button>
      <div className="flex justify-center mt-4 space-x-2">
        {Array.from({ length: Math.ceil(items.length / itemsPerView) }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i * itemsPerView)}
            className={`w-3 h-3 rounded-full ${Math.floor(currentIndex / itemsPerView) === i ? 'bg-teal-500' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Blogs() {
  return (
    <main>
      <Section title="From Our Tech Blog" bgColor="bg-white">
        <div className="hidden md:block">
          <Carousel items={blogsData} itemsPerView={3} />
        </div>
        <div className="md:hidden">
          <Carousel items={blogsData} itemsPerView={1} />
        </div>
      </Section>
    </main>
  );
}
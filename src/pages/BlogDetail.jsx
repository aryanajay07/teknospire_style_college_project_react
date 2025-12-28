import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import Container from "../components/Container.jsx";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import { blogsData } from "../data/content.js";

export default function BlogDetail() {
  const { slug } = useParams();
  const blog = blogsData.find(b => b.slug === slug);

  useEffect(() => {
    if (blog) {
      document.title = `${blog.title} | Tecnospire`;
    }
  }, [blog]);

  if (!blog) {
    return (
      <main>
        <Section title="Blog Post Not Found" bgColor="bg-white">
          <Container className="text-center">
            <p className="body mb-4">The blog post you're looking for doesn't exist.</p>
            <Link to="/blogs">
              <Button variant="primary">Back to Blogs</Button>
            </Link>
          </Container>
        </Section>
      </main>
    );
  }

  const relatedPosts = blogsData.filter(b => b.id !== blog.id).slice(0, 2);

  return (
    <main>
      {/* Hero Image */}
      <section className="relative h-96 bg-gray-200 flex items-center justify-center">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <Container className="relative text-center text-white">
          <h1 className="heading-1 mb-4">{blog.title}</h1>
          <div className="flex items-center justify-center space-x-4 text-sm">
            <span>{blog.date}</span>
            <span>•</span>
            <span>{blog.readingTime}</span>
          </div>
        </Container>
      </section>

      {/* Content */}
      <Section bgColor="bg-white">
        <Container className="max-w-4xl mx-auto">
          <article className="prose prose-lg max-w-none">
            <p className="body">{blog.content}</p>
          </article>
        </Container>
      </Section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <Section title="Related Posts" bgColor="bg-teal-50">
          <Container>
            <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
              {relatedPosts.map(post => (
                <div key={post.id} className="card">
                  <div className="aspect-video bg-gray-200 rounded-t-lg mb-4"></div>
                  <h3 className="heading-5 mb-2">{post.title}</h3>
                  <p className="body-small text-gray-600 mb-4">{post.excerpt}</p>
                  <Link to={`/blogs/${post.slug}`}>
                    <Button variant="link" className="text-teal-600 hover:text-teal-700">Read More</Button>
                  </Link>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}
    </main>
  );
}
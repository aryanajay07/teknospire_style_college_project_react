import Container from "../components/Container.jsx";
import Section from "../components/Section.jsx";
import Button from "../components/Button.jsx";
import { home, contact, blogs, servicesData } from "../data/content.js";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section id="hero" className="relative min-h-screen flex items-center bg-gradient-to-br from-teal-400 via-teal-500 to-green-400 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="3" fill="white" />
                <rect x="15" y="15" width="30" height="1" fill="white" />
                <rect x="15" y="45" width="30" height="1" fill="white" />
                <rect x="15" y="15" width="1" height="30" fill="white" />
                <rect x="45" y="15" width="1" height="30" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-pattern)" />
          </svg>
        </div>
        <Container className="relative z-10 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <h1 className="heading-1 leading-tight">
                Empowering Businesses with <span className="text-yellow-300">Cutting-Edge Technology</span>
              </h1>
              <p className="body-large opacity-90 max-w-lg leading-relaxed">
                At Tecnospire, we deliver innovative IT solutions that drive growth, enhance user experiences, and transform your digital presence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" className="bg-white text-teal-600 hover:bg-gray-100 shadow-lg">
                  Get Started
                </Button>
                <Button variant="secondary" className="border-white text-white hover:bg-white hover:text-teal-600 shadow-lg">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="image-rounded w-full h-96 bg-gray-200 transform rotate-3 hover:rotate-0 transition-transform duration-500"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-yellow-300 rounded-full opacity-20 animate-pulse"></div>
            </div>
          </div>
        </Container>
        {/* Overlapping element */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-white transform -skew-y-1"></div>
      </section>

      {/* Marquee */}
      <div className="bg-black text-white py-4 overflow-hidden">
        <div className="marquee-container">
          <div className="marquee-content">
            {home.marquee.concat(home.marquee).map((item, index) => (
              <span key={index} className="mx-8 text-lg font-semibold whitespace-nowrap">
                ✦ {item} ✦
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <Section id="services" className="py-20 md:py-32">
        <Container>
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Our Services</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              Comprehensive IT solutions tailored to your business needs, from development to deployment.
            </p>
          </div>
          <div className="space-y-16">
            {servicesData.slice(0, 3).map((service, index) => (
              <div key={service.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">{service.icon}</span>
                    </div>
                    <h3 className="heading-3">{service.title}</h3>
                  </div>
                  <p className="body-large text-gray-600">{service.shortDescription}</p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                      Professional Development
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                      Quality Assurance
                    </li>
                    <li className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                      Ongoing Support
                    </li>
                  </ul>
                  <Button variant="outline" className="mt-4">
                    Learn More
                  </Button>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="image-rounded bg-gray-200 h-80 transform hover:scale-105 transition-transform duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Why Choose Us */}
      <Section id="about" variant="dark" className="py-20 md:py-32">
        <Container>
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">{home.whyChooseUs.title}</h2>
            <p className="body-large text-gray-300 max-w-2xl mx-auto">
              {home.whyChooseUs.subtitle}
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="body-large text-center mb-12 text-gray-200">{home.whyChooseUs.desc}</p>
            <div className="grid gap-6 md:grid-cols-2">
              {home.whyChooseUs.points.map((point, index) => (
                <div key={index} className="flex items-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300">
                  <div className="w-4 h-4 bg-yellow-300 rounded-full mr-4 flex-shrink-0"></div>
                  <span className="body text-white">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Stats */}
      <Section className="py-20 md:py-32">
        <Container>
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Our Achievements</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              Numbers that speak for themselves - our commitment to excellence.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-200 transition-colors">
                <span className="text-2xl">📊</span>
              </div>
              <div className="text-4xl font-bold text-teal-600 mb-2">500+</div>
              <div className="body text-gray-600">Projects Completed</div>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-200 transition-colors">
                <span className="text-2xl">😊</span>
              </div>
              <div className="text-4xl font-bold text-teal-600 mb-2">200+</div>
              <div className="body text-gray-600">Happy Clients</div>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-200 transition-colors">
                <span className="text-2xl">👥</span>
              </div>
              <div className="text-4xl font-bold text-teal-600 mb-2">50+</div>
              <div className="body text-gray-600">Team Members</div>
            </div>
            <div className="card text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-200 transition-colors">
                <span className="text-2xl">🏆</span>
              </div>
              <div className="text-4xl font-bold text-teal-600 mb-2">10+</div>
              <div className="body text-gray-600">Years Experience</div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section className="py-20 md:py-32">
        <Container>
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">What Our Clients Say</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="card p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-100 rounded-full -mr-16 -mt-16 opacity-50"></div>
              <div className="relative z-10">
                <div className="text-6xl text-teal-200 mb-4">"</div>
                <p className="body-large italic mb-6 text-gray-700 leading-relaxed">
                  "Tecnospire transformed our business with their innovative solutions. Their team is professional, reliable, and delivers exceptional results. We couldn't be happier with the partnership."
                </p>
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center mr-4 text-white font-bold text-xl">
                    JD
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">John Doe</div>
                    <div className="body-small text-gray-600">CEO, TechCorp</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Blogs */}
      <Section id="blogs" className="py-20 md:py-32">
        <Container>
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">From Our Tech Blog</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest trends, insights, and best practices in technology.
            </p>
          </div>
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Featured Post */}
              <div className="lg:col-span-2">
                <div className="card group hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-teal-200 to-teal-400 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-10 transition-opacity"></div>
                    <div className="absolute top-4 left-4 bg-yellow-300 text-black px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm text-teal-600 font-medium">5 min read</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{blogs.posts[0]?.date || 'Dec 2023'}</span>
                    </div>
                    <h3 className="heading-3 mb-3 group-hover:text-teal-600 transition-colors">{blogs.posts[0]?.title || 'Latest Tech Trends'}</h3>
                    <p className="body text-gray-600 mb-4">{blogs.posts[0]?.excerpt || 'Discover the latest innovations shaping the future of technology.'}</p>
                    <Button variant="link" className="text-teal-600 hover:text-teal-700 p-0">
                      Read More →
                    </Button>
                  </div>
                </div>
              </div>
              {/* Secondary Posts */}
              <div className="space-y-6">
                {blogs.posts.slice(1, 3).map((post, index) => (
                  <div key={post.id} className="card group hover:shadow-lg transition-all duration-300 p-6">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 group-hover:scale-105 transition-transform"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-teal-600 font-medium">{post.readingTime || '3 min read'}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-xs text-gray-600">{post.date || 'Dec 2023'}</span>
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-teal-600 transition-colors">{post.title}</h4>
                        <Button variant="link" size="sm" className="text-teal-600 hover:text-teal-700 p-0">
                          Read More
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Newsletter */}
      <Section variant="dark" className="py-20 md:py-32">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="heading-2 mb-4">Stay Updated</h2>
            <p className="body-large text-gray-300 mb-8">
              Subscribe to our newsletter for the latest updates, insights, and exclusive content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent"
              />
              <Button variant="primary" className="bg-yellow-300 text-black hover:bg-yellow-400 px-8 py-3">
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-gray-400 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </Container>
      </Section>

      {/* Get in Touch */}
      <Section id="contact" className="py-20 md:py-32">
        <Container>
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">Get in Touch</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              {contact.sub}
            </p>
          </div>
          <div className="grid gap-12 lg:grid-cols-2 max-w-6xl mx-auto">
            <div className="space-y-8">
              <div className="card p-8">
                <h3 className="heading-3 mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">📧</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Email</div>
                      <p className="body text-gray-600">{contact.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">📞</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Phone</div>
                      <p className="body text-gray-600">{contact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">📍</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">Address</div>
                      <p className="body text-gray-600">{contact.address}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card p-8 bg-gradient-to-br from-teal-50 to-green-50">
                <h4 className="heading-4 mb-4">Why Choose Us?</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                    <span className="body-small">24/7 Support Available</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                    <span className="body-small">Free Initial Consultation</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                    <span className="body-small">Customized Solutions</span>
                  </li>
                </ul>
              </div>
            </div>

            <form className="card p-8 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Field label="Name">
                  <input
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 body focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="Your full name"
                  />
                </Field>

                <Field label="Contact Number">
                  <input
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 body focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    placeholder="Your phone number"
                  />
                </Field>
              </div>

              <Field label="Email">
                <input
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 body focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                  placeholder="your.email@example.com"
                  type="email"
                />
              </Field>

              <Field label="Message">
                <textarea
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 body focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
                  rows={5}
                  placeholder="Tell us about your project..."
                />
              </Field>

              <div className="pt-4">
                <Button variant="primary" type="submit" className="w-full py-3">
                  Send Message
                </Button>
              </div>
            </form>
          </div>
        </Container>
      </Section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";

const featuredBooks = [
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    price: "$18.99",
    cover:
      "https://images.unsplash.com/photo-1524578271613-d550eacf6090?auto=format&fit=crop&w=480&q=80",
  },
  {
    title: "Project Hail Mary",
    author: "Andy Weir",
    price: "$21.50",
    cover:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=480&q=80",
  },
  {
    title: "The Vanishing Half",
    author: "Brit Bennett",
    price: "$16.00",
    cover:
      "https://images.unsplash.com/photo-1529651737248-dad5e287768e?auto=format&fit=crop&w=480&q=80",
  },
];

const staffPicks = [
  {
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    description: "A tender story about friendship, creativity, and second chances.",
  },
  {
    title: "Yellowface",
    author: "R. F. Kuang",
    description: "A sharp, satirical look at ambition and the publishing world.",
  },
  {
    title: "The House in the Cerulean Sea",
    author: "T. J. Klune",
    description: "A whimsical tale filled with heart, magic, and found family.",
  },
];

const categories = [
  {
    title: "Fiction",
    description: "From sweeping epics to fast-paced thrillers, discover new worlds.",
  },
  {
    title: "Non-fiction",
    description: "Dive into memoirs, history, science, and stories that inspire action.",
  },
  {
    title: "Young Adult",
    description: "Coming-of-age tales and adventures for the next generation of readers.",
  },
  {
    title: "Children's",
    description: "Imaginative stories to spark curiosity in every young book lover.",
  },
];

const testimonials = [
  {
    quote:
      "Every recommendation has been spot on. The curated lists make finding my next read effortless.",
    name: "Jordan Lee",
  },
  {
    quote:
      "The staff always knows exactly what to suggest. Their monthly book club is a highlight.",
    name: "Priya Patel",
  },
  {
    quote:
      "Fast shipping, beautiful packaging, and the best indie selection around. A perfect experience.",
    name: "Elias Nguyen",
  },
];

const blogPosts = [
  {
    title: "5 Cozy Reads for Rainy Afternoons",
    excerpt: "Curl up with atmospheric stories that pair perfectly with a warm mug.",
    date: "March 14, 2024",
  },
  {
    title: "Author Spotlight: Britt Bennett on Craft",
    excerpt: "We sat down with Britt to talk character, pacing, and what is next.",
    date: "February 28, 2024",
  },
  {
    title: "Building a Reading Habit That Sticks",
    excerpt: "Simple, joyful ways to keep books at the center of your routine.",
    date: "January 18, 2024",
  },
];

export default function Home() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="brand">
          <span className="brand-mark">Leaf &amp; Lore</span>
          <p>Your neighborhood bookstore in pixel-perfect form.</p>
        </div>
        <nav className="site-nav">
          <Link href="#featured">Featured</Link>
          <Link href="#categories">Categories</Link>
          <Link href="#staff-picks">Staff Picks</Link>
          <Link href="#events">Events</Link>
          <Link href="#newsletter">Newsletter</Link>
        </nav>
        <div className="nav-actions">
          <Link className="ghost-btn" href="#newsletter">
            Join Membership
          </Link>
          <Link className="primary-btn" href="#featured">
            Shop Now
          </Link>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">New season, new stories</p>
            <h1>Discover the books everyone will be talking about next.</h1>
            <p>
              Leaf &amp; Lore curates the best in fiction, non-fiction, and indie voices.
              Explore handpicked collections, attend intimate author events, and keep
              your shelves stocked with unforgettable reads.
            </p>
            <div className="hero-actions">
              <Link className="primary-btn" href="#featured">
                Browse bestsellers
              </Link>
              <Link className="ghost-btn" href="#events">
                View events calendar
              </Link>
            </div>
          </div>
          <div className="hero-gallery">
            {featuredBooks.map((book) => (
              <article key={book.title} className="hero-card">
                <div className="image-wrap">
                  <Image
                    src={book.cover}
                    alt={`${book.title} cover`}
                    width={240}
                    height={320}
                    priority
                  />
                </div>
                <div className="card-body">
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                  <span>{book.price}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="featured" className="section">
          <div className="section-header">
            <h2>Featured Shelves</h2>
            <Link href="#" className="link">
              View full catalog →
            </Link>
          </div>
          <div className="grid three">
            {featuredBooks.map((book) => (
              <article key={book.title} className="book-card">
                <div className="book-cover">
                  <Image
                    src={book.cover}
                    alt={`${book.title} cover art`}
                    width={200}
                    height={280}
                  />
                </div>
                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                  <div className="price-row">
                    <span>{book.price}</span>
                    <button type="button">Add to cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="categories" className="section alt">
          <div className="section-header">
            <h2>Browse by Category</h2>
            <p>Find the perfect story for every reader, mood, and moment.</p>
          </div>
          <div className="grid four">
            {categories.map((category) => (
              <article key={category.title} className="category-card">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <Link href="#" className="link">
                  Explore {category.title.toLowerCase()} →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="staff-picks" className="section">
          <div className="section-header">
            <h2>Staff Picks</h2>
            <p>Curated by the booksellers who read everything so you do not have to.</p>
          </div>
          <div className="grid three">
            {staffPicks.map((pick) => (
              <article key={pick.title} className="staff-card">
                <h3>{pick.title}</h3>
                <span className="staff-author">{pick.author}</span>
                <p>{pick.description}</p>
                <Link href="#" className="link">
                  Reserve a copy →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="events" className="section alt">
          <div className="section-header">
            <h2>Upcoming In-Store Events</h2>
            <p>Join us for author talks, community book clubs, and writing workshops.</p>
          </div>
          <div className="events-grid">
            <article className="event-card">
              <h3>Author Talk: Heart of the Horizon</h3>
              <p>April 11 · 7:00 PM</p>
              <p>
                Meet sci-fi sensation Mira Solis as she discusses world-building and signs
                exclusive editions.
              </p>
              <Link href="#" className="link">
                Reserve your seat →
              </Link>
            </article>
            <article className="event-card">
              <h3>Poetry &amp; Prose Open Mic</h3>
              <p>April 19 · 6:30 PM</p>
              <p>
                Share your latest work or cheer on local voices at our monthly community
                open mic night.
              </p>
              <Link href="#" className="link">
                Sign up to read →
              </Link>
            </article>
            <article className="event-card">
              <h3>Cookbook Club: Spring Harvest</h3>
              <p>April 27 · 5:00 PM</p>
              <p>
                Cook your way through seasonal recipes, then gather to swap dishes and
                stories in-store.
              </p>
              <Link href="#" className="link">
                Download recipe list →
              </Link>
            </article>
          </div>
        </section>

        <section className="section testimonials">
          <div className="section-header">
            <h2>Beloved by Readers</h2>
          </div>
          <div className="grid three">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className="testimonial-card">
                <p>“{testimonial.quote}”</p>
                <cite>- {testimonial.name}</cite>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="section alt">
          <div className="section-header">
            <h2>Latest from the Journal</h2>
            <Link href="#" className="link">
              Read all stories →
            </Link>
          </div>
          <div className="grid three">
            {blogPosts.map((post) => (
              <article key={post.title} className="blog-card">
                <span className="blog-date">{post.date}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link href="#" className="link">
                  Continue reading →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="newsletter" className="section newsletter">
          <div className="newsletter-inner">
            <h2>Become a Leaf &amp; Lore Insider</h2>
            <p>
              Get curated reading lists, early access to signed editions, and invites to
              members-only gatherings.
            </p>
            <form className="newsletter-form">
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <input id="email" type="email" placeholder="you@example.com" />
              <button type="submit">Subscribe</button>
            </form>
            <p className="newsletter-footnote">
              We respect your inbox. Unsubscribe anytime in a single click.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <span className="brand-mark">Leaf &amp; Lore</span>
          <p>123 Market Street · Riverdale, OR</p>
          <p>Open daily · 9:00 AM - 8:00 PM</p>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li>
              <Link href="#">Shipping &amp; returns</Link>
            </li>
            <li>
              <Link href="#">Gift cards</Link>
            </li>
            <li>
              <Link href="#">Accessibility</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul>
            <li>
              <Link href="#">Instagram</Link>
            </li>
            <li>
              <Link href="#">TikTok</Link>
            </li>
            <li>
              <Link href="#">Goodreads</Link>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

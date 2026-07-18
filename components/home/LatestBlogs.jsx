import Image from "next/image";
import Link from "next/link";

import "@/styles/home/LatestBlogs.css";

const blogs = [
  {
    id: 1,
    title: "Vastu Consultant in Punjab: Complete Guide",
    image: "/blog/blog1.jfif",
    description:
      "Learn how professional Vastu consultation can improve residential and commercial spaces.",
    slug: "/blog",
  },
  {
    id: 2,
    title: "South Facing House Vastu Explained",
    image: "/blog/blog2.jfif",
    description:
      "Understand common myths, practical tips, and Vastu recommendations for south-facing homes.",
    slug: "/blog",
  },
  {
    id: 3,
    title: "5 Common Vastu Mistakes to Avoid",
    image: "/blog/blog3.jfif",
    description:
      "Discover the most common planning mistakes and how to avoid them while designing your home.",
    slug: "/blog",
  },
];

export default function LatestBlogs() {
  return (
    <section className="latest-blogs">
      <div className="section-heading">
        <span className="section-tag">Latest Articles</span>

        <h2>Explore Our Latest Insights</h2>

        <p>
          Stay informed with expert articles on Vastu,
          architecture, interior planning, and practical
          design ideas.
        </p>
      </div>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <article className="blog-card" key={blog.id}>
            <div className="blog-image-wrapper">
              <Image
                src={blog.image}
                alt={blog.title}
                width={600}
                height={380}
                className="blog-image"
              />
            </div>

            <div className="blog-content">
              <h3>{blog.title}</h3>

              <p>{blog.description}</p>

              <Link href={blog.slug}>
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
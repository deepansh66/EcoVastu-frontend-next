"use client";

import { useState } from "react";
import Link from "next/link";
import "../../styles/home/ServicesSplit.css";

export default function ServicesSplit() {

  const [showPre, setShowPre] = useState(false);
  const [showPost, setShowPost] = useState(false);

  const preConstruction = [
    {
      title: "Plot & Land Assessment",
      description:
        "Detailed analysis of plot direction, shape, slope, and surrounding energy before beginning construction.",
    },
    {
      title: "New Construction Design",
      description:
        "Vastu-compliant layout planning for rooms, entrances, kitchen, staircase, and overall energy alignment.",
    },
    {
      title: "Architectural Planning",
      description:
        "Collaboration with architectural concepts to ensure balanced space utilization and positive directional flow.",
    },
    {
      title: "Complete Design Package",
      description:
        "End-to-end vastu consultation including layout corrections, floor planning, and construction guidance.",
    },
  ];

  const postConstruction = [
    {
      title: "Existing Home Vastu Assessment",
      description:
        "Your home is built. We assess every room, every direction, every zone — and tell you honestly where it stands.",
    },
    {
      title: "Commercial Space Vastu Assessment",
      description:
        "Entrance, counter, cabin, reception — spatial layout directly affects how your business performs.",
    },
    {
      title: "Renovation Vastu Guidance",
      description:
        "Before you renovate — know what to change, what to keep, and what the priority order should be.",
    },
    {
      title: "Vastu Interior Refresh",
      description:
        "No demolition. Furniture placement, colours, minor adjustments — maximum improvement without structural change.",
    },
  ];

  return (
    <section className="split-wrapper">

      {/* PRE CONSTRUCTION */}

      <section className="split-section">

        <div className="split-block">

          <h2 className="split-title">
            I'm planning to build as per Vastu
          </h2>

          <p className="split-desc">
            → Help me plan it right
          </p>

          <button
            className="dropdown-btn"
            onClick={() => setShowPre(!showPre)}
          >
            Explore Services ↗
          </button>

          <div
            className={`dropdown-content ${
              showPre ? "show" : ""
            }`}
          >
            {preConstruction.map((item) => (
              <div
                key={item.title}
                className="dropdown-item"
              >
                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* POST CONSTRUCTION */}

      <section className="split-section">

        <div className="split-block">

          <h2 className="split-title">
            My property is built-up
          </h2>

          <p className="split-desc">
            → Show me what can be improved
          </p>

          <button
            className="dropdown-btn"
            onClick={() => setShowPost(!showPost)}
          >
            Explore Services ↗
          </button>

          <div
            className={`dropdown-content ${
              showPost ? "show" : ""
            }`}
          >
            {postConstruction.map((item) => (
              <Link
                href="/services"
                key={item.title}
                className="dropdown-link"
              >
                <div className="dropdown-item">

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>
              </Link>
            ))}
          </div>

        </div>

      </section>

    </section>
  );
}
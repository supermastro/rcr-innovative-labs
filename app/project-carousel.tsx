"use client";

import Link from "next/link";
import { useRef } from "react";

export type HomeProject = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  coverMediaId: string | null;
};

export default function ProjectCarousel({ projects }: { projects: HomeProject[] }) {
  const track = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const element = track.current;
    if (!element) return;
    element.scrollBy({
      left: direction * Math.max(element.clientWidth, 280),
      behavior: "smooth",
    });
  }

  return (
    <div className="project-carousel">
      <button className="carousel-arrow carousel-prev" type="button" onClick={() => move(-1)} aria-label="Scorri ai lavori precedenti">
        ←
      </button>
      <div className="project-track" ref={track}>
        {projects.map((project) => (
          <Link className="project-folder" href={`/lavori/${project.slug}`} key={project.slug}>
            <div className="project-folder-cover">
              {project.coverMediaId ? (
                <img src={`/media/${project.coverMediaId}`} alt={`Copertina di ${project.title}`} />
              ) : (
                <span>{project.title.slice(0, 2).toUpperCase()}</span>
              )}
              <small>{project.category}</small>
            </div>
            <div className="project-folder-copy">
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <strong>Apri la cartella <span>→</span></strong>
            </div>
          </Link>
        ))}
      </div>
      <button className="carousel-arrow carousel-next" type="button" onClick={() => move(1)} aria-label="Scorri ai lavori successivi">
        →
      </button>
    </div>
  );
}

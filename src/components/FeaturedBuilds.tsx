import { getByCategory, type Category } from "@/data/projects";
import ShowcaseCard from "./ShowcaseCard";
import ProjectCard from "./ProjectCard";

type Group = {
  category: Category;
  title: string;
  subtitle: string;
};

// The three headline shelves, in the order a buyer shops.
const SHOWCASE_GROUPS: Group[] = [
  {
    category: "websites",
    title: "Websites for businesses",
    subtitle: "Landing pages and business sites that turn visitors into enquiries.",
  },
  {
    category: "store",
    title: "Online stores",
    subtitle: "Custom storefronts built to sell.",
  },
  {
    category: "apps",
    title: "Web apps",
    subtitle: "Custom tools that replace spreadsheets and paperwork.",
  },
];

function GroupHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6 flex flex-col gap-1 border-b border-border pb-3.5 sm:flex-row sm:items-baseline sm:gap-3.5">
      <h3 className="font-display text-2xl font-medium tracking-tight">{title}</h3>
      <p className="text-sm text-muted">{subtitle}</p>
    </div>
  );
}

export default function FeaturedBuilds() {
  const others = getByCategory("others");

  return (
    <section id="work" className="mx-auto w-full max-w-6xl px-6 py-20">
      <div className="mb-12 text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">
          Featured builds
        </p>
        <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
          Real work, <span className="italic text-accent">shipped</span>
        </h2>
      </div>

      <div className="flex flex-col gap-16">
        {SHOWCASE_GROUPS.map((group) => {
          const items = getByCategory(group.category);
          if (items.length === 0) return null;

          return (
            <div key={group.category}>
              <GroupHeader title={group.title} subtitle={group.subtitle} />
              <div
                className={`grid grid-cols-1 gap-6 ${
                  items.length > 1 ? "lg:grid-cols-2" : ""
                }`}
              >
                {items.map((project) => (
                  <ShowcaseCard key={project.title} project={project} />
                ))}
              </div>
            </div>
          );
        })}

        {others.length > 0 && (
          <div>
            <GroupHeader title="Others" subtitle="Smaller builds and experiments." />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

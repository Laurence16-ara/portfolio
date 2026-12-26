import { fireEvent, render, screen } from "@testing-library/react";
import App from "@/App";
import { ABOUT, AI_AGENT, DEMOS, HOME, PROJECTS } from "@/data/site";

beforeAll(() => {
  HTMLMediaElement.prototype.pause = vi.fn();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  Element.prototype.scrollIntoView = vi.fn();
});

const visit = (path: string) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

describe("site data (src/data/site.ts)", () => {
  it("has a unique slug and code for every project", () => {
    const slugs = PROJECTS.map((p) => p.slug);
    const codes = PROJECTS.map((p) => p.code);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(codes).size).toBe(codes.length);
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9-]+$/));
  });

  it("gives every numbered workflow step a matching note", () => {
    PROJECTS.flatMap((p) => p.workflows ?? []).forEach((w) => {
      w.steps.forEach((s) => {
        if (s.note) expect(w.notes?.[s.note - 1], `${w.title}: note ${s.note}`).toBeDefined();
      });
    });
  });
});

describe("pages", () => {
  it("renders the homepage with every project in it", () => {
    visit("/");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(HOME.headlineLead);
    PROJECTS.forEach((p) => {
      expect(document.querySelector(`a[href="/work/${p.slug}"]`), p.slug).not.toBeNull();
    });
  });

  it("shows the about section with every question answered", () => {
    visit("/");
    expect(document.querySelector("#about")).toHaveTextContent(ABOUT.note);
    ABOUT.questions.forEach((x) => {
      expect(screen.getByRole("heading", { name: x.q })).toBeInTheDocument();
      expect(document.querySelector("#about")).toHaveTextContent(x.a);
    });
  });

  it("switches the demo when one is picked from the list", () => {
    visit("/");
    DEMOS.items.forEach((d) => {
      const project = PROJECTS.find((p) => p.slug === d.slug);
      expect(project, d.slug).toBeDefined();
      fireEvent.click(screen.getByRole("tab", { name: new RegExp(d.business) }));
      expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
      expect(screen.getByRole("tabpanel")).toHaveTextContent(project!.name);
    });
  });

  it.each(PROJECTS.map((p) => [p.name, p]))("renders the %s project page", (_, p) => {
    visit(`/work/${p.slug}`);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(p.name);
    expect(document.title).toContain(p.name);
  });

  it("renders the privacy page and links to it from the homepage", () => {
    visit("/");
    expect(document.querySelector('a[href="/privacy"]')).not.toBeNull();
    visit("/privacy");
    expect(screen.getByRole("heading", { level: 1, name: "Privacy" })).toBeInTheDocument();
  });

  it("renders the AI agent page and links to it from the homepage", () => {
    visit("/");
    expect(document.querySelector('a[href="/ai-agent"]')).not.toBeNull();
    visit("/ai-agent");
    expect(screen.getByRole("heading", { level: 1, name: AI_AGENT.title })).toBeInTheDocument();
    AI_AGENT.call.forEach((t) => expect(screen.getByRole("list", { name: "The call" })).toHaveTextContent(t.text));
  });

  it("shows the 404 page for unknown addresses", () => {
    visit("/work/not-a-project");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("404");
  });

  it("sends the old booking pages to the booking section", () => {
    visit("/discovery-call");
    expect(window.location.pathname).toBe("/");
    expect(window.location.hash).toBe("#book");
  });
});

import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Footer from "@/components/Footer";

describe("Footer", () => {
  it("renders a <footer> element", () => {
    const html = renderToStaticMarkup(<Footer />);
    expect(html).toMatch(/^<footer[\s>]/);
    expect(html).toMatch(/<\/footer>$/);
  });

  it("renders the current year alongside the site name", () => {
    const html = renderToStaticMarkup(<Footer />);
    const year = new Date().getFullYear();
    expect(html).toContain(`${year} AgentClinic`);
  });

  it("forwards a className to the <footer>", () => {
    const html = renderToStaticMarkup(<Footer className="shell-footer" />);
    expect(html).toContain('class="shell-footer"');
  });
});

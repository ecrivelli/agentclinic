import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Header from "@/components/Header";

describe("Header", () => {
  it("renders a <header> element", () => {
    const html = renderToStaticMarkup(<Header />);
    expect(html).toMatch(/^<header[\s>]/);
    expect(html).toMatch(/<\/header>$/);
  });

  it("displays the site name", () => {
    const html = renderToStaticMarkup(<Header />);
    expect(html).toContain("AgentClinic");
  });

  it("forwards a className to the <header>", () => {
    const html = renderToStaticMarkup(<Header className="shell-header" />);
    expect(html).toContain('class="shell-header"');
  });
});

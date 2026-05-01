import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Layout from "@/components/Layout";

describe("Layout", () => {
  it("renders header, main, and footer in that order", () => {
    const html = renderToStaticMarkup(
      <Layout>
        <p>page content</p>
      </Layout>,
    );
    const headerIndex = html.indexOf("<header");
    const mainIndex = html.indexOf("<main");
    const footerIndex = html.indexOf("<footer");

    expect(headerIndex).toBeGreaterThanOrEqual(0);
    expect(mainIndex).toBeGreaterThan(headerIndex);
    expect(footerIndex).toBeGreaterThan(mainIndex);
  });

  it("places children inside the <main>", () => {
    const html = renderToStaticMarkup(
      <Layout>
        <p data-testid="page">page content</p>
      </Layout>,
    );
    const mainOpen = html.indexOf("<main");
    const mainClose = html.indexOf("</main>");
    const slice = html.slice(mainOpen, mainClose);
    expect(slice).toContain("<p data-testid=\"page\">page content</p>");
  });

  it("renders exactly one of each landmark element", () => {
    const html = renderToStaticMarkup(
      <Layout>
        <p>x</p>
      </Layout>,
    );
    expect(html.match(/<header/g)?.length).toBe(1);
    expect(html.match(/<main/g)?.length).toBe(1);
    expect(html.match(/<footer/g)?.length).toBe(1);
  });
});

import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Main from "@/components/Main";

describe("Main", () => {
  it("renders a <main> element wrapping its children", () => {
    const html = renderToStaticMarkup(
      <Main>
        <p>hello</p>
      </Main>,
    );
    expect(html).toBe("<main><p>hello</p></main>");
  });

  it("forwards a className to the <main>", () => {
    const html = renderToStaticMarkup(
      <Main className="shell-main">child</Main>,
    );
    expect(html).toContain('class="shell-main"');
  });
});

export function showPage(pageId: string) {
  const element = document.getElementById("pg-" + pageId);
  if (element) {
    // Calculate header height to offset the scroll (so the title isn't hidden under the nav)
    const offset = 70;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }

  // // For portfolio specifically, render items if not already rendered
  // if (pageId === "portfolio") {
  //   const grid = document.getElementById("portfolio-grid");
  //   // if (grid && grid.children.length === 0) renderPortfolio("all");
  // }
}

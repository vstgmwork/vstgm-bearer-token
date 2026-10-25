const search = document.getElementById("endpoint-search");
const groups = Array.from(document.querySelectorAll(".group"));
const count = document.getElementById("endpoint-count");
const noResults = document.getElementById("no-results");

function filterEndpoints() {
  const query = search.value.trim().toLocaleLowerCase();
  let visible = 0;

  for (const group of groups) {
    const category = group.querySelector("h3").textContent.toLocaleLowerCase();
    let groupVisible = 0;
    for (const endpoint of group.querySelectorAll(".endpoint")) {
      const matches = !query || category.includes(query) || endpoint.textContent.toLocaleLowerCase().includes(query);
      endpoint.hidden = !matches;
      if (matches) groupVisible++;
    }
    group.hidden = groupVisible === 0;
    const categoryLink = document.querySelector(`.category-nav a[href="#${group.id}"]`);
    categoryLink.hidden = groupVisible === 0;
    visible += groupVisible;
  }

  count.textContent = `${visible} ${visible === 1 ? "endpoint" : "endpoints"}`;
  noResults.hidden = visible !== 0;
}

search.addEventListener("input", filterEndpoints);
filterEndpoints();

const timingDetails = document.getElementById("timing-details");
timingDetails.addEventListener("toggle", () => {
  if (!timingDetails.open) return;
  const navigation = performance.getEntriesByType("navigation")[0];
  const content = document.getElementById("timing-content");
  if (!navigation) {
    content.textContent = "Navigation timing is unavailable in this browser.";
    return;
  }
  const metrics = [
    ["DNS", navigation.domainLookupEnd - navigation.domainLookupStart],
    ["Connection", navigation.connectEnd - navigation.connectStart],
    ["Response", navigation.responseEnd - navigation.responseStart],
    ["DOMContentLoaded", navigation.domContentLoadedEventEnd],
    ["Load", navigation.loadEventEnd]
  ];
  const list = document.createElement("dl");
  for (const [name, duration] of metrics) {
    const term = document.createElement("dt");
    term.textContent = name;
    const value = document.createElement("dd");
    value.textContent = `${Math.round(duration)} ms`;
    list.append(term, value);
  }
  content.replaceChildren(list);
});

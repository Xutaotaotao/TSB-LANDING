(function () {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".top-nav a").forEach((link) => {
    const target = link.getAttribute("href");
    if (target === current || (current === "" && target === "index.html")) {
      link.classList.add("active");
    }
  });

  const printButton = document.querySelector("[data-print]");
  if (printButton) {
    printButton.addEventListener("click", () => window.print());
  }

  if (window.mermaid) {
    window.mermaid.initialize({
      startOnLoad: true,
      securityLevel: "loose",
      theme: "base",
      themeVariables: {
        fontFamily: "-apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, Arial",
        primaryColor: "#eff6ff",
        primaryBorderColor: "#2563eb",
        primaryTextColor: "#172033",
        lineColor: "#8b96aa",
        secondaryColor: "#f0fdf4",
        tertiaryColor: "#fffbeb"
      },
      flowchart: {
        curve: "basis",
        nodeSpacing: 42,
        rankSpacing: 52
      }
    });
  }
})();

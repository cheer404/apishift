const internalLinks = document.querySelectorAll('a[href^="#"]');
const copyButton = document.querySelector("[data-copy-code]");
const sampleCode = document.querySelector("#sample-code");

internalLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (copyButton && sampleCode) {
  copyButton.addEventListener("click", async () => {
    const code = sampleCode.innerText;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(code);
      } else {
        throw new Error("Clipboard API is unavailable.");
      }
      copyButton.textContent = "Copied";
    } catch (error) {
      const range = document.createRange();
      const selection = window.getSelection();

      if (!selection) {
        copyButton.textContent = "Copy failed";
        return;
      }

      range.selectNodeContents(sampleCode);
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand("copy");
      selection.removeAllRanges();
      copyButton.textContent = "Copied";
    }

    window.setTimeout(() => {
      copyButton.textContent = "Copy";
    }, 1800);
  });
}

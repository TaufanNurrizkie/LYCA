/* ==========================================================================
   LYCA - Main Script
   --------------------------------------------------------------------------
   Interaksi JavaScript murni tanpa library.
   ========================================================================== */

// Pause animasi charm saat di-hover
document.querySelectorAll(".charm-float").forEach((charm) => {
  charm.addEventListener("mouseenter", () => {
    charm.style.animationPlayState = "paused";
  });

  charm.addEventListener("mouseleave", () => {
    charm.style.animationPlayState = "running";
  });
});

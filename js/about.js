$(function () {
  $(".reveal-toggle").on("click", function () {
    const $button = $(this);
    const $panel = $("#" + $button.attr("aria-controls"));
    const opening = $button.attr("aria-expanded") === "false";

    $button.attr("aria-expanded", String(opening));
    $panel.stop(true, true)[opening ? "slideDown" : "slideUp"](400);
  });
});
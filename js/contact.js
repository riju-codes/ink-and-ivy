$(function () {
  const rules = {
    name: v => v.length >= 2 ? "" : "Please enter your full name (at least 2 characters).",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Please enter a valid email address, for example name@example.com.",
    message: v => (v.length >= 10 && v.length <= 300) ? "" : "Your message must be between 10 and 300 characters."
  };

  function check(field) {
    const $input = $("#" + field);
    const error = rules[field]($.trim($input.val()));
    $("#" + field + "-error").text(error);
    $input.attr("aria-invalid", error ? "true" : "false");
    return !error;
  }

  function showEntry(entry) {
    const $item = $("<li>").append(
      $("<strong>").text(entry.name),
      document.createTextNode(" (" + entry.topic + "): "),
      $("<span>").text(entry.message)
    ).hide();
    $("#entries").append($item);
    $item.fadeIn(400);
  }

  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    const results = Object.keys(rules).map(check);
    if (results.includes(false)) {
      $("#form-status").text("Please fix the highlighted fields.");
      $("[aria-invalid='true']").first().trigger("focus");
      return;
    }
    const entry = {
      name: $.trim($("#name").val()),
      email: $.trim($("#email").val()),
      topic: $("#topic").val(),
      message: $.trim($("#message").val()),
      date: new Date().toISOString()
    };
    saveEnquiry(entry);
    showEntry(entry);
    this.reset();
    $("#message-count").text("0 / 300 characters (minimum 10)");
    $("#form-status").text("Thank you, " + entry.name + ". Your message has been saved.");
  });

  Object.keys(rules).forEach(f => $("#" + f).on("blur", () => check(f)));

  $("#message").on("input", function () {
    $("#message-count").text(this.value.length + " / 300 characters (minimum 10)");
  });

  getEnquiries().forEach(showEntry);
});
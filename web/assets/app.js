// Acme Coffee Club demo app. Dummy data only. Client-side check, no real auth.
var DEMO_EMAIL = "demo@acme.coffee";
var DEMO_PASSWORD = "demo-brew-2026";
(function () {
  var form = document.getElementById("login-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("email").value.trim().toLowerCase();
      var pw = document.getElementById("password").value;
      if (email === DEMO_EMAIL && pw === DEMO_PASSWORD) {
        sessionStorage.setItem("acme-signed-in", "1");
        window.location.href = "../account/";
      } else {
        document.getElementById("error").textContent = "Wrong email or password.";
      }
    });
  }
  var isAccount = document.getElementById("next-delivery");
  if (isAccount) {
    if (sessionStorage.getItem("acme-signed-in") !== "1") { window.location.replace("../login/"); return; }
    var status = document.getElementById("status");
    document.getElementById("skip").addEventListener("click", function () {
      document.getElementById("next-delivery").textContent = "Tuesday, February 3";
      status.textContent = "Skipped. Your next delivery is Tuesday, February 3.";
    });
    document.getElementById("pause").addEventListener("click", function () {
      status.textContent = "Subscription paused (demo only).";
    });
    document.getElementById("signout").addEventListener("click", function () {
      sessionStorage.removeItem("acme-signed-in"); window.location.href = "../login/";
    });
    var roast = document.getElementById("change-roast");
    if (roast) roast.addEventListener("click", function () { status.textContent = "Roast options coming soon (demo only)."; });
  }
})();

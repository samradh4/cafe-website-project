document.addEventListener("DOMContentLoaded", function () {
  console.log("Café Wink JavaScript loaded successfully.");

  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");
  var navItems = document.querySelectorAll(".nav-links a");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.classList.toggle("active");
      navLinks.classList.toggle("open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  navItems.forEach(function (item) {
    item.addEventListener("click", function () {
      if (navToggle) {
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      }

      if (navLinks) {
        navLinks.classList.remove("open");
      }

      document.body.classList.remove("menu-open");
    });
  });

  // Content is always visible. No JavaScript-dependent reveal hiding.
var revealItems = document.querySelectorAll(".reveal");
revealItems.forEach(function (item) {
  item.classList.remove("will-animate");
  item.classList.add("visible");
});

// Menu filters
  var productTabs = document.querySelectorAll(".product-tab");
  var productCards = document.querySelectorAll(".product-card");

  productTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      productTabs.forEach(function (button) {
        button.classList.remove("active");
      });

      tab.classList.add("active");
      var filter = tab.getAttribute("data-filter");

      productCards.forEach(function (card) {
        var category = card.getAttribute("data-category");
        var shouldShow = filter === "all" || category === filter;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  // Animated counters
  var counters = document.querySelectorAll("[data-count]");

  function animateCounter(element) {
    var target = Number(element.getAttribute("data-count"));
    var decimal = target % 1 !== 0;
    var duration = 1300;
    var startedAt = performance.now();

    function frame(now) {
      var progress = Math.min((now - startedAt) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = target * eased;

      element.textContent = decimal
        ? current.toFixed(1)
        : Math.floor(current).toLocaleString("en-IN");

      if (progress < 1) {
        window.requestAnimationFrame(frame);
      }
    }

    window.requestAnimationFrame(frame);
  }

  if ("IntersectionObserver" in window) {
    var counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  } else {
    counters.forEach(function (counter) {
      animateCounter(counter);
    });
  }

  // WhatsApp reservation form
  var reservationForm = document.getElementById("reservation-form");
  var formStatus = document.getElementById("form-status");

  if (reservationForm) {
    reservationForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var data = new FormData(reservationForm);
      var name = String(data.get("name") || "").trim();
      var phone = String(data.get("phone") || "").trim();
      var date = String(data.get("date") || "");
      var time = String(data.get("time") || "");
      var guests = String(data.get("guests") || "");
      var request = String(data.get("message") || "").trim();

      if (!name || !phone || !date || !time || !guests) {
        if (formStatus) {
          formStatus.textContent = "Please complete all required fields.";
        }
        return;
      }

      var formattedDate = new Date(date + "T00:00:00").toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "long",
          year: "numeric"
        }
      );

      var messageParts = [
        "Hello Café Wink, I would like to request a table reservation.",
        "",
        "Name: " + name,
        "Phone: " + phone,
        "Date: " + formattedDate,
        "Time: " + time,
        "Guests: " + guests
      ];

      if (request) {
        messageParts.push("Request: " + request);
      }

      messageParts.push("", "Please confirm availability. Thank you!");

      var whatsappUrl =
        "https://wa.me/919289300949?text=" +
        encodeURIComponent(messageParts.join("\n"));

      if (formStatus) {
        formStatus.textContent =
          "Opening WhatsApp with your reservation details…";
      }

      window.open(whatsappUrl, "_blank");
    });
  }

  // Prevent past dates
  var dateInput = document.querySelector('input[name="date"]');

  if (dateInput) {
    var now = new Date();
    var localDate = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000
    )
      .toISOString()
      .split("T")[0];

    dateInput.min = localDate;
  }

  var year = document.getElementById("year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
});

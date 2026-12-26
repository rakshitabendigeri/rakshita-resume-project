/* ==========================================================================
   script.js - JavaScript & jQuery Interactions
   This file contains:
   - Part A: Vanilla JavaScript features
   - Part B: jQuery animations & interactive features
   ========================================================================== */

/* ==========================================================================
   PART A: VANILLA JAVASCRIPT
   Runs once the basic HTML document has loaded.
   ========================================================================== */
document.addEventListener("DOMContentLoaded", function () {
  // 1. Highlight the active link in the navigation bar automatically
  highlightActiveNav();

  // 2. Display a time-based greeting on the Home page (Good Morning/Afternoon/Evening)
  updateTimeGreeting();

  // 3. Automatically set the current year inside the footer
  updateFooterYear();

  // 4. Copy email address button on the Contact page
  setupCopyEmailButton();

  // 5. Print button on Resume and Bio-data pages
  setupPrintButtons();

  // 6. Client-side validation for the Contact page form
  setupContactFormValidation();
});

/* Function 1: Highlight active page link in the navbar */
function highlightActiveNav() {
  var currentPage = window.location.pathname.split("/").pop();
  if (currentPage === "") {
    currentPage = "index.html";
  }

  var navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach(function (link) {
    var linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

/* Function 2: Show time-based welcome greeting on the Home page */
function updateTimeGreeting() {
  var greetingEl = document.getElementById("timeGreeting");
  if (!greetingEl) return;

  var hour = new Date().getHours();
  var message = "Welcome to My Portfolio";

  if (hour < 12) {
    message = "Good Morning! Welcome to My Portfolio";
  } else if (hour < 17) {
    message = "Good Afternoon! Welcome to My Portfolio";
  } else {
    message = "Good Evening! Welcome to My Portfolio";
  }

  greetingEl.textContent = message;
}

/* Function 3: Keep copyright year up to date */
function updateFooterYear() {
  var yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* Function 4: Copy email placeholder to clipboard with visual feedback */
function setupCopyEmailButton() {
  var copyBtn = document.getElementById("copyEmailBtn");
  var emailEl = document.getElementById("emailText");
  if (!copyBtn || !emailEl) return;

  copyBtn.addEventListener("click", function () {
    var emailValue = emailEl.textContent.trim();

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(emailValue).then(function () {
        showCopyFeedback(copyBtn);
      });
    } else {
      // Fallback for older browsers or file:// URLs
      var tempInput = document.createElement("input");
      tempInput.value = emailValue;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      showCopyFeedback(copyBtn);
    }
  });
}

function showCopyFeedback(button) {
  var originalText = button.textContent;
  button.textContent = "Copied!";
  button.disabled = true;

  setTimeout(function () {
    button.textContent = originalText;
    button.disabled = false;
  }, 1800);
}

/* Function 5: Print Resume or Bio-data cleanly */
function setupPrintButtons() {
  var printBtns = document.querySelectorAll(".js-print-btn");
  printBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });
}

/* Function 6: Contact form validation (pure JavaScript) */
function setupContactFormValidation() {
  var form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload (static site demo)

    var nameInput = document.getElementById("senderName");
    var emailInput = document.getElementById("senderEmail");
    var subjectInput = document.getElementById("senderSubject");
    var messageInput = document.getElementById("senderMessage");

    var nameError = document.getElementById("nameError");
    var emailError = document.getElementById("emailError");
    var subjectError = document.getElementById("subjectError");
    var messageError = document.getElementById("messageError");

    // Clear previous error messages
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    var isValid = true;

    // Validate Name
    if (nameInput.value.trim().length < 2) {
      nameError.textContent = "Please enter your name (at least 2 characters).";
      isValid = false;
    }

    // Validate Email with a simple regular expression
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    // Validate Subject
    if (subjectInput.value.trim().length < 3) {
      subjectError.textContent = "Please enter a short subject.";
      isValid = false;
    }

    // Validate Message
    if (messageInput.value.trim().length < 10) {
      messageError.textContent = "Please write a message of at least 10 characters.";
      isValid = false;
    }

    // If all fields are valid, show animated success message using jQuery (or fallback)
    if (isValid) {
      var senderName = nameInput.value.trim();
      var statusText = "Thank you, " + senderName + "! Your message passed validation. Since this static website does not have a backend server, please email rakshitabendigeri28@gmail.com directly for a quick response.";

      if (window.jQuery) {
        jQuery("#formStatus").stop(true, true).hide().text(statusText).slideDown(350);
      } else {
        var statusBox = document.getElementById("formStatus");
        statusBox.textContent = statusText;
        statusBox.style.display = "block";
      }

      form.reset();
    }
  });
}

/* ==========================================================================
   PART B: jQUERY FEATURES & ANIMATIONS
   Makes sure jQuery is loaded before running interactive animations.
   ========================================================================== */
if (window.jQuery) {
  jQuery(document).ready(function ($) {
    // 1. Mobile Navigation Menu Toggle (Hamburger Button)
    $("#menuToggle").on("click", function () {
      $(this).toggleClass("open");
      var isExpanded = $(this).hasClass("open");
      $(this).attr("aria-expanded", isExpanded);
      $("#navLinks").stop(true, true).slideToggle(260);
    });

    // Ensure menu resets cleanly when resizing back to desktop width
    $(window).on("resize", function () {
      if ($(window).width() > 768) {
        $("#navLinks").removeAttr("style");
        $("#menuToggle").removeClass("open").attr("aria-expanded", "false");
      }
    });

    // 2. Dismissible Welcome Bar on the Home page
    if ($("#welcomeBar").length && !sessionStorage.getItem("welcomeDismissed")) {
      $("#welcomeBar").delay(300).slideDown(350);
    }

    $("#closeWelcome").on("click", function () {
      $("#welcomeBar").slideUp(260);
      sessionStorage.setItem("welcomeDismissed", "true");
    });

    // 3. Interactive "Say Hello" button on Home page
    $("#sayHelloBtn").on("click", function () {
      var $btn = $(this);
      $("#helloBox").stop(true, true).slideToggle(300, function () {
        if ($(this).is(":visible")) {
          $btn.text("Hide Greeting");
        } else {
          $btn.text("Say Hello");
        }
      });
    });

    // 4. Navbar shadow & Back-to-Top button visibility on scroll
    $(window).on("scroll", function () {
      var scrollTop = $(this).scrollTop();

      if (scrollTop > 30) {
        $(".site-header").addClass("scrolled");
      } else {
        $(".site-header").removeClass("scrolled");
      }

      if (scrollTop > 260) {
        $("#backToTop").fadeIn(220);
      } else {
        $("#backToTop").fadeOut(220);
      }

      // Trigger scroll-based animations
      animateSkillBars();
      revealCardsOnScroll();
    });

    // 5. Smooth scroll back to top
    $("#backToTop").on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 500);
    });

    // 6. Smooth scrolling for same-page anchor links (e.g., #skills, #projects)
    $('a[href^="#"]').on("click", function (event) {
      var targetId = $(this).attr("href");
      if (targetId.length > 1 && $(targetId).length) {
        event.preventDefault();
        var offsetTop = $(targetId).offset().top - 85; // Leave room for sticky navbar
        $("html, body").animate({ scrollTop: offsetTop }, 500);
      }
    });

    // 7. Animated Skill Progress Bars on Resume page
    function animateSkillBars() {
      var windowBottom = $(window).scrollTop() + $(window).height();

      $(".skill-fill").each(function () {
        var $bar = $(this);
        if ($bar.data("animated")) return;

        var barTop = $bar.offset().top;
        if (barTop < windowBottom - 20) {
          var level = $bar.attr("data-level") || "0";
          $bar.css("width", level + "%");
          $bar.data("animated", true);
        }
      });
    }

    // 8. Smooth Fade-In Reveal Animation for Cards
    function revealCardsOnScroll() {
      var windowBottom = $(window).scrollTop() + $(window).height();

      $(".reveal").each(function () {
        var $el = $(this);
        if ($el.hasClass("visible")) return;

        var elTop = $el.offset().top;
        if (elTop < windowBottom - 30) {
          $el.addClass("visible");
        }
      });
    }

    // Run once on initial page load so visible elements animate immediately
    animateSkillBars();
    revealCardsOnScroll();

    // 9. Interactive Project Category Filter (Resume page)
    $(".filter-btn").on("click", function () {
      var filterValue = $(this).attr("data-filter");

      $(".filter-btn").removeClass("active");
      $(this).addClass("active");

      if (filterValue === "all") {
        $(".project-card").stop(true, true).fadeIn(280);
      } else {
        $(".project-card").each(function () {
          var category = $(this).attr("data-category");
          if (category === filterValue) {
            $(this).stop(true, true).fadeIn(280);
          } else {
            $(this).stop(true, true).fadeOut(200);
          }
        });
      }
    });

    // 10. Expand / Collapse Project Details (Resume page)
    $(".details-btn").on("click", function () {
      var $btn = $(this);
      var $details = $btn.siblings(".project-details");

      $details.stop(true, true).slideToggle(280, function () {
        if ($details.is(":visible")) {
          $btn.text("Hide Details");
        } else {
          $btn.text("View Details");
        }
      });
    });

    // 11. Toggle Declaration Section (Bio-data page)
    $("#toggleDeclarationBtn").on("click", function () {
      var $btn = $(this);
      $("#declarationBody").stop(true, true).slideToggle(280, function () {
        if ($(this).is(":visible")) {
          $btn.text("Hide Declaration");
        } else {
          $btn.text("Show Declaration");
        }
      });
    });
  });
}

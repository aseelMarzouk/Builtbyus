
// قائمة التنقل في الجوال

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "فتح القائمة");
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "إغلاق القائمة" : "فتح القائمة"
        );

    });

    // إغلاق القائمة عند اختيار أحد الروابط

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // إغلاق القائمة عند الضغط خارجها

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".navbar")) {
            closeMenu();
        }
    });

    // إغلاق القائمة باستخدام لوحة المفاتيح

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}

// =========================
// Team Profile Interaction
// =========================

const profileButtons = document.querySelectorAll(
    ".profile-toggle"
);

profileButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const detailsId = button.getAttribute(
            "aria-controls"
        );

        const details = document.getElementById(
            detailsId
        );

        if (!details) return;

        const isExpanded =
            button.getAttribute("aria-expanded") === "true";

        button.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        details.hidden = isExpanded;

        button.querySelector("span").textContent =
            isExpanded ? "+" : "−";

    });

});

// =========================
// Skills Table Filter
// =========================

const skillFilter = document.getElementById("skill-filter");

const skillRows = document.querySelectorAll(
    "#skills-table-body tr"
);

const skillCount = document.getElementById("skill-count");

if (skillFilter && skillCount) {

    skillFilter.addEventListener("change", function () {

        const selectedSkill = skillFilter.value;

        let visibleCount = 0;

        skillRows.forEach(function (row) {

            const memberSkills = row.dataset.skills.split(" ");

            const matches =
                selectedSkill === "all" ||
                memberSkills.includes(selectedSkill);

            row.hidden = !matches;

            if (matches) {
                visibleCount++;
            }

        });

        skillCount.textContent =
            "عدد العضوات: " + visibleCount;

    });

}

// =========================
// Projects Filter
// =========================

const projectFilters = document.querySelectorAll(
    ".filter-btn"
);

const projectCards = document.querySelectorAll(
    ".project-card"
);

const projectsCount = document.getElementById(
    "projects-count"
);

projectFilters.forEach(function (button) {

    button.addEventListener("click", function () {

        projectFilters.forEach(function (filter) {

            filter.classList.remove("active");

            filter.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const selectedCategory = button.dataset.filter;

        let visibleProjects = 0;

        projectCards.forEach(function (card) {

            const matches =
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory;

            card.hidden = !matches;

            if (matches) {
                visibleProjects++;
            }

        });

        if (projectsCount) {
            projectsCount.textContent =
                "عدد الأعمال: " + visibleProjects;
        }

    });

});


// =========================
// Project Details Dialogs
// =========================

const projectDetailButtons = document.querySelectorAll(
    ".project-details-btn"
);

projectDetailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const dialogId = button.dataset.dialog;

        const dialog = document.getElementById(dialogId);

        if (dialog && !dialog.open) {
            dialog.showModal();
        }

    });

});


// إغلاق نوافذ التفاصيل

const projectDialogs = document.querySelectorAll(
    ".project-dialog"
);

projectDialogs.forEach(function (dialog) {

    const closeButton = dialog.querySelector(
        ".dialog-close"
    );

    if (closeButton) {

        closeButton.addEventListener("click", function () {

            dialog.close();

        });

    }

    // الإغلاق عند الضغط خارج النافذة

    dialog.addEventListener("click", function (event) {

        const rect = dialog.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (event.target === dialog && outside) {
            dialog.close();
        }

    });

});


// =========================
// Image Fallback
// =========================

const projectImages = document.querySelectorAll(
    ".project-image img"
);

projectImages.forEach(function (image) {

    function showFallback() {

        image.hidden = true;

        const fallback = image.parentElement.querySelector(
            ".media-fallback"
        );

        if (fallback) {
            fallback.hidden = false;
        }

    }

    image.addEventListener("error", showFallback);

    if (image.complete && image.naturalWidth === 0) {
        showFallback();
    }

});


// =========================
// Video Error Handling
// =========================

const projectVideo = document.querySelector(
    ".video-card video"
);

const videoError = document.getElementById(
    "video-error"
);

if (projectVideo && videoError) {

    function showVideoError() {
        videoError.hidden = false;
    }

    projectVideo.addEventListener(
        "error",
        showVideoError
    );

    const videoSource = projectVideo.querySelector(
        "source"
    );

    if (videoSource) {

        videoSource.addEventListener(
            "error",
            showVideoError
        );

    }

    if (projectVideo.error) {
        showVideoError();
    }

    projectVideo.addEventListener(
        "loadeddata",
        function () {
            videoError.hidden = true;
        }
    );

}

// =========================
// Contact Form Validation
// =========================

const contactForm = document.getElementById(
    "contact-form"
);

if (contactForm) {

    const nameInput = document.getElementById("name");

    const emailInput = document.getElementById("email");

    const messageInput = document.getElementById("message");

    const messageCount = document.getElementById(
        "message-count"
    );

    const formStatus = document.getElementById(
        "form-status"
    );

    // حساب عدد حروف الرسالة

    messageInput.addEventListener("input", function () {

        messageCount.textContent =
            messageInput.value.length + " / 500";

    });


    // عرض رسالة الخطأ

    function showFieldError(input, message) {

        const errorElement = document.getElementById(
            input.id + "-error"
        );

        input.classList.add("invalid");

        input.setAttribute("aria-invalid", "true");

        if (errorElement) {
            errorElement.textContent = message;
        }

    }


    // إزالة رسالة الخطأ

    function clearFieldError(input) {

        const errorElement = document.getElementById(
            input.id + "-error"
        );

        input.classList.remove("invalid");

        input.removeAttribute("aria-invalid");

        if (errorElement) {
            errorElement.textContent = "";
        }

    }


    // التحقق من النموذج

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        formStatus.hidden = true;

        let isValid = true;

        const name = nameInput.value.trim();

        const email = emailInput.value.trim();

        const message = messageInput.value.trim();

        clearFieldError(nameInput);
        clearFieldError(emailInput);
        clearFieldError(messageInput);


        // التحقق من الاسم

        if (name.length < 2) {

            showFieldError(
                nameInput,
                "يرجى كتابة اسم صحيح."
            );

            isValid = false;

        }


        // التحقق من البريد الإلكتروني

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showFieldError(
                emailInput,
                "يرجى إدخال بريد إلكتروني صحيح."
            );

            isValid = false;

        }


        // التحقق من الرسالة

        if (message.length < 10) {

            showFieldError(
                messageInput,
                "يرجى كتابة رسالة لا تقل عن 10 أحرف."
            );

            isValid = false;

        }


        // إيقاف النموذج إذا كانت البيانات غير صحيحة

        if (!isValid) {

            const firstInvalid = contactForm.querySelector(
                ".invalid"
            );

            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;

        }


        // نجاح التحقق التجريبي

        formStatus.textContent =
            "شكرًا لك " + name +
            "، تم التحقق من بيانات رسالتك بنجاح. " +
            "هذا النموذج تجريبي ولم تُرسل الرسالة فعليًا.";

        formStatus.hidden = false;


        // تفريغ الحقول

        contactForm.reset();

        messageCount.textContent = "0 / 500";

    });


    // إزالة الخطأ عند تعديل الحقول

    [nameInput, emailInput, messageInput].forEach(
        function (input) {

            input.addEventListener("input", function () {

                clearFieldError(input);

                formStatus.hidden = true;

            });

        }
    );

}


// =========================
// Embedded About Page
// =========================

// إخفاء القائمة والفوتر عند عرض الصفحة داخل iframe

if (window.self !== window.top) {

    document.body.classList.add("embedded-page");

}

// Pause Darb Video

const darbDialog = document.getElementById("darb-dialog");

if (darbDialog) {

    darbDialog.addEventListener("close", function () {

        const video = darbDialog.querySelector("video");

        if (video) {
            video.pause();
        }

    });

}

// Fix Darb Project Dialog

{
    const darbModal = document.getElementById("darb-dialog");

    const darbButton = document.querySelector(
        '[data-dialog="darb-dialog"]'
    );

    if (darbButton && darbModal) {

        darbButton.addEventListener("click", function () {

            if (!darbModal.open) {
                darbModal.showModal();
            }

        });

        const closeButton =
            darbModal.querySelector(".dialog-close");

        if (closeButton) {
            closeButton.addEventListener("click", function () {
                darbModal.close();
            });
        }

        darbModal.addEventListener("close", function () {

            const video = darbModal.querySelector("video");

            if (video) {
                video.pause();
            }

        });

    }
}
document.querySelectorAll('[data-dialog="darb-dialog"]')
    .forEach(function (button) {

        button.addEventListener("click", function () {

            const video = document.getElementById("darbVideo");

            if (video) {
                video.load();
            }

        });

    });
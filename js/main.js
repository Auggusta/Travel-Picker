document.addEventListener("DOMContentLoaded", function() {
    if (window.location.href.indexOf("result") !== -1) {
        renderResult();
    }
    if (window.location.href.indexOf("days") !== -1) {
        renderDays();
    }
    initContactForm();
    initSearchForm();
    checkPlanForm();
    updateHeaderLinks();
    initBurger();
});

/*
Flex Custom JS Scripts
*/
(function ($) {
  ("use strict");

  // ================= sticky Header ======================
  var stickyOn = $(window);
  stickyOn.on("scroll", function () {
    var scroll = stickyOn.scrollTop();
    if (scroll < 5) {
      $("#sticky-menu").removeClass("sticky");
    } else {
      $("#sticky-menu").addClass("sticky");
    }
  });

  //====================== Mobile menu  ======================
  $(".flex-mobile-menu-bar").on("click", function () {
    $(".flex-mobile-menu").addClass("show");
  });
  $(".mobile-menu-bar-close").on("click", function () {
    $(".flex-mobile-menu").removeClass("show");
  });

  //======================== Swiper js One ======================
  var swiperOne = new Swiper(".swiper.one", {
    loop: true,
    spaceBetween: 0,
    grabCursor: true,
    speed: 2500,
    slidesPerView: 1,
    // autoplay: {
    //   delay: 4000,
    // },
    pagination: {
      el: ".swiper-pagination.one",
      clickable: true,
    },
  });
})(jQuery);

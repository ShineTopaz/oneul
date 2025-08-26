$('#fullpage').fullpage({
    //options here
    responsiveWidth: 1024,
    autoScrolling: true,
    scrollHorizontally: true,
    navigation: true, //좌우에 영역지정 메뉴
    navigationPosition: 'right', //right 기본값
    navigationTooltips: ['o’neul', 'Menu', 'People', 'Room'],
    showActiveTooltip: true,
    onLeave: function (origin, destination, direction, trigger) {
        if (destination === 5) {
            console.log("번호");
            $("#fp-nav").fadeOut();
        } else {
            $("#fp-nav").fadeIn();
        };
    },
});


/* header */

$(".btn_ham").click(function () {
    $(".mgnb_wrap").animate({ "right": "0" })
})

$(".btn_close").click(function () {
    $(".mgnb_wrap").animate({ "right": "-100%" })
})





/* menu */
$(".menu_list li").mouseenter(function () {
    $(this).find(".txt_bg").stop().animate({ "width": "100%" })
})
$(".menu_list li").mouseleave(function () {
    $(this).find(".txt_bg").stop().animate({ "width": "0%" })
})

const menu_list = new Swiper(".menu_list", {
    loop: true,
    breakpoints: {
        1200: {
            slidesPerView: 4,
            spaceBetween: 10,
        },
        900: {
            slidesPerView: 3,
            spaceBetween: 10,
        },
        600: {
            slidesPerView: 2,
            spaceBetween: 10,
        },
    }

})


/* room */
const room_list = new Swiper(".room_list", {
    loop: true,
    speed: 700,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    breakpoints: {
        1280: {
            slidesPerView: 3,
            spaceBetween: 30,

        },

        900: {
            slidesPerView: 2,
            spaceBetween: 10,
        },

        600: {
            slidesPerView: 1.5,
            spaceBetween: 10,
        },

        400: {
            slidesPerView: 1
        },

    },

})
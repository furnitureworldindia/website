/* ===================================================================
    
    Template Name   : furniture world
    
* ================================================================= */
(function($) {
    "use strict";
	
    $(document).on('ready', function() {
		
		
        /* ==================================================
            # Wow Init
		===============================================*/
        var wow = new WOW({
            boxClass: 'wow', // animated element css class (default is wow)
            animateClass: 'animated', // animation css class (default is animated)
            offset: 0, // distance to the element when triggering the animation (default is 0)
            mobile: true, // trigger animations on mobile devices (default is true)
            live: true // act on asynchronously loaded content (default is true)
		});
        wow.init();
		
		
        /* ==================================================
            # Tooltip Init
		===============================================*/
        $('[data-toggle="tooltip"]').tooltip(); 
        
		
        /* ==================================================
            # Smooth Scroll
		===============================================*/
        $("body").scrollspy({
            target: ".navbar-collapse",
            offset: 200
		});
        $('a.smooth-menu').on('click', function(event) {
            var $anchor = $(this);
            var headerH = '75';
            $('html, body').stop().animate({
                scrollTop: $($anchor.attr('href')).offset().top - headerH + "px"
			}, 1500, 'easeInOutExpo');
            event.preventDefault();
		});
		
		
        /* ==================================================
            # Equal Height Init
		===============================================*/
        $(window).on('resize', function() {
            $(".equal-height").equalHeights();
		});
		
        $(".equal-height").equalHeights().find("img, iframe, object").on('load', function() {
            $(".equal-height").equalHeights();
		});
		
        /* ==================================================
            # Fun Factor Init
		===============================================*/
        $('.timer').countTo();
        $('.fun-fact').appear(function() {
            $('.timer').countTo();
			}, {
            accY: -100
		});
		
		
        /* ==================================================
            # Magnific popup init
		===============================================*/
        $(".popup-link").magnificPopup({
            type: 'image',
            // other options
		});
		
        $(".popup-gallery").magnificPopup({
            type: 'image',
            gallery: {
                enabled: true
			},
            // other options
		});
		
        $(".popup-youtube, .popup-vimeo, .popup-gmaps").magnificPopup({
            type: "iframe",
            mainClass: "mfp-fade",
            removalDelay: 160,
            preloader: false,
            fixedContentPos: false
		});
		
        $('.magnific-mix-gallery').each(function() {
            var $container = $(this);
            var $imageLinks = $container.find('.item');
			
            var items = [];
            $imageLinks.each(function() {
                var $item = $(this);
                var type = 'image';
                if ($item.hasClass('magnific-iframe')) {
                    type = 'iframe';
				}
                var magItem = {
                    src: $item.attr('href'),
                    type: type
				};
                magItem.title = $item.data('title');
                items.push(magItem);
			});
			
            $imageLinks.magnificPopup({
                mainClass: 'mfp-fade',
                items: items,
                gallery: {
                    enabled: true,
                    tPrev: $(this).data('prev-text'),
                    tNext: $(this).data('next-text')
				},
                type: 'image',
                callbacks: {
                    beforeOpen: function() {
                        var index = $imageLinks.index(this.st.el);
                        if (-1 !== index) {
                            this.goTo(index);
						}
					}
				}
			});
		});
		
		
        /* ==================================================
            # Success Stories Carousel
		===============================================*/
        $('.stories-carusel').owlCarousel({
            loop: false,
            nav: false,
            dots: true,
            autoplay: true,
            items: 1,
            navText: [
                "<i class='fa fa-angle-left'></i>",
                "<i class='fa fa-angle-right'></i>"
			],
		});
		
        /* ==================================================
            # Banner Carousel
		===============================================*/
        $('.banner-carousel').owlCarousel({
            loop: false,
            nav: false,
            dots: true,
            autoplay: true,
            items: 1,
            navText: [
                "<i class='fa fa-angle-left'></i>",
                "<i class='fa fa-angle-right'></i>"
			],
		});
		
		
        /* ==================================================
            # Our Offer Carousel
		===============================================*/
        $('.our-offer-carousel').owlCarousel({
            loop: false,
            margin: 30,
            nav: false,
            navText: [
                "<i class='fa fa-angle-left'></i>",
                "<i class='fa fa-angle-right'></i>"
			],
            dots: true,
            autoplay: true,
            responsive: {
                0: {
                    items: 1
				},
                600: {
                    items: 2
				},
                1000: {
                    items: 3
				}
			}
		});
		
		
        /* ==================================================
            # Blog Carousel
		===============================================*/
        $('.blog-carousel').owlCarousel({
            loop: false,
            margin: 30,
            nav: false,
            navText: [
                "<i class='fa fa-angle-left'></i>",
                "<i class='fa fa-angle-right'></i>"
			],
            dots: true,
            autoplay: true,
            responsive: {
                0: {
                    items: 1
				},
                600: {
                    items: 2
				},
                1000: {
                    items: 3
				}
			}
		});
		
		
        /* ==================================================
            # Team Carousel
		===============================================*/
        $('.team-carousel').owlCarousel({
            loop: false,
            margin: 30,
            nav: false,
            navText: [
                "<i class='fa fa-angle-left'></i>",
                "<i class='fa fa-angle-right'></i>"
			],
            dots: true,
            autoplay: true,
            responsive: {
                0: {
                    items: 1
				},
                600: {
                    items: 2
				},
                1000: {
                    items: 3
				}
			}
		});
		
		
        /* ==================================================
            # Testomonails Carousel
		===============================================*/
        $('.testimonial-items').owlCarousel({
            loop: false,
            nav: false,
            dots: true,
            autoplay: true,
            items: 1,
            navText: [
                "<i class='fa fa-angle-left'></i>",
                "<i class='fa fa-angle-right'></i>"
			],
		});
		
		
        /* ==================================================
            # Clients Carousel
		===============================================*/
        $('.clients-items').owlCarousel({
            loop: true,
            margin: 20,
            nav: false,
            navText: [
                "<i class='fa fa-angle-left'></i>",
                "<i class='fa fa-angle-right'></i>"
			],
            dots: true,
            autoplay: true,
            responsive: {
                0: {
                    items: 2
				},
                600: {
                    items: 2
				},
                1000: {
                    items: 3
				}
			}
		});
		
		
        /* ==================================================
            Preloader Init
		===============================================*/
        $(window).on('load', function() {
            // Animate loader off screen
            $(".se-pre-con").fadeOut("slow");;
		});
		
		
        /* ==================================================
            Contact Form Field Reset
		===============================================*/
        $('.contact-form').on('submit',function(){
            $('.contact-form').find('input,textarea').each(function(i){
                $(this).val('');
			});
		});
		
		
        /* ==================================================
            Contact Form Validations
		================================================== */
        $('.contact-form').click(function(e) {
			e.preventDefault();
		    var error = false;
			
			if(!$("#name").val().match(/^[a-zA-Z\s]+$/)) {
				$("#name-info").html("You must enter your name");
				var error = true;
			}						
			if(!$("#name").val()) {
				$("#name-info").html("You must enter your name");
				var error = true;
			}
			if(!$("#email").val().match(/^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/)) {
				$("#email-info").html("You must enter a valid email address");
				var error = true;
			}
			if(!$("#email").val()) {
				$("#email-info").html("You must enter email address");
				var error = true;
			}
			if(!$("#phone").val().match(/^[6-9][0-9]{9}$/)) {
				$("#phone-info").html("You must enter a valid Phone number");
				var error = true;
			}
			if(!$("#phone").val()) {
				$("#phone-info").html("You must enter Phone number");
				var error = true;
			}
			if(!$("#location").val()) {
				$("#location-info").html("Please fill all fields!");
				var error = true;
			}
			
			if(!$("#comments").val()) {
				$("#comments-info").html("Please fill all fields!");
				var error = true;
			}
			
			if (error == false)
			{//alert('33');
				$("#submit").html("Sending...");
				$("#submit").attr("disabled", true);
				// alert("success");
				jQuery.ajax({
					//url: "https://script.google.com/macros/s/AKfycbzdZYde_a8L75wNP3ojjZ0OotnSgrAlMWnegN7GpWRBXOb0GlhiWlCCgrRIfJew8Mbd/exec",
                                        url:"https://script.google.com/macros/s/AKfycbzBrosS7edyBx6qkZ06OxhO6U2NNMXl1521-0Vos0AmVpvVF0I4A8Q6ZMUMVEyzRWe3/exec",
					type: "POST",
					//data:'name='+$("#name").val()+'&email='+$("#email").val()+'&phone='+$("#phone").val()+'&comments='+$("#comments").val(),
					data:'name='+$("#name").val()+'&email='+$("#email").val()+'&phone='+$("#phone").val()+'&location='+$("#location").val()+'&comments='+$("#comments").val()+'&Source='+$("#utm_source").val()+'&Medium='+$("#utm_medium").val()+'&Campaign='+$("#utm_campaign").val(),
					
					//response: dataString,
					success:function(data){
						$('#message').fadeIn().html("Your message has been sent. Thank you!");
						setTimeout(function() {
							$('#message').fadeOut("slow");
							window.location.href = "https://furnitureworldindia.com/premiumfurniturestore/success.html";
						}, 10000000 );
				
						$(".contact-form")[0].reset();
						$("#submit").html("Send Message");
						$("#submit").attr("disabled", false);
					},
					error:function (){
						$("#message").html(data);
						$("#submit").html("Resubmit...");
						$("#submit").attr("disabled", false);
					}
				});
			}
			
		});
		
	}); // end document ready function
})(jQuery); // End jQuery

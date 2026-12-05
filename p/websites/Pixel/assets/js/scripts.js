/*
Author       : Themesvila.
Template Name: Pixel - Material Design Agency Template
Version      : 1.0
*/

(function($) {
	'use strict';
	
	jQuery(document).on('ready', function(){
	
		/*PRELOADER JS*/
			$(window).on('load', function() { 
				$('.status').fadeOut();
				$('.preloader').delay(350).fadeOut('slow'); 
			}); 
		/*END PRELOADER JS*/

		/*START MENU JS*/
			$('a.page-scroll').on('click', function(e){
				var anchor = $(this);
				$('html, body').stop().animate({
					scrollTop: $(anchor.attr('href')).offset().top - 50
				}, 1500);
				e.preventDefault();
			});		

			$(window).on('scroll', function() {
			  if ($(this).scrollTop() > 100) {
				$('.menu-top').addClass('menu-shrink');
			  } else {
				$('.menu-top').removeClass('menu-shrink');
			  }
			});
						
			$(document).on('click','.navbar-collapse.in',function(e) {
			if( $(e.target).is('a') && $(e.target).attr('class') != 'dropdown-toggle' ) {
				$(this).collapse('hide');
			}
			});						
		/*END MENU JS*/ 
		
		/*START PROGRESS-BAR JS*/
			$('.progress-bar > span').each(function(){
				var $this = $(this);
				var width = $(this).data('percent');
				$this.css({
					'transition' : 'width 2s'
				});
				
				setTimeout(function() {
					$this.appear(function() {
							$this.css('width', width + '%');
					});
				}, 500);
			});
		/*END PROGRESS-BAR JS*/
		
		
		/*START PORTFOLIO POPUP JS*/
			  $("a[data-rel^='prettyPhoto']").prettyPhoto();				 
			  $('#projectModal').on('shown.bs.modal', function () {
				  $('#myInput').focus()
			  })
		/*END PORTFOLIO POPUP JS*/
		
		
		/*START COUNDOWN JS*/
			$('.counter_feature').on('inview', function(event, visible, visiblePartX, visiblePartY) {
				if (visible) {
					$(this).find('.timer').each(function () {
						var $this = $(this);
						$({ Counter: 0 }).animate({ Counter: $this.text() }, {
							duration: 2000,
							easing: 'swing',
							step: function () {
								$this.text(Math.ceil(this.Counter));
							}
						});
					});
					$(this).unbind('inview');
				}
			});
		/*END COUNDOWN JS */

		/*START VIDEO JS*/  
			function autoPlayYouTubeModal() {
				var trigger = $("body").find('[data-toggle="modal"]');
				trigger.on("click",function() {
				  var theModal = $(this).data("target"),
					videoSRC = $('#video-modal iframe').attr('src'),
					videoSRCauto = videoSRC + "?autoplay=1";
				  $(theModal + ' iframe').attr('src', videoSRCauto);
				  $(theModal + ' button.close').on("click",function() {
					$(theModal + ' iframe').attr('src', videoSRC);
				  });
				  $('.modal').on("click",function() {
					$(theModal + ' iframe').attr('src', videoSRC);
				  });
				});
			  }
			autoPlayYouTubeModal();		  
		/*END VIDEO JS*/
		
		/*START PARTNER LOGO*/
			$('.partner').owlCarousel({
			  autoPlay: 3000, //Set AutoPlay to 3 seconds
			  items : 4,
			  itemsDesktop : [1199,3],
			  itemsDesktopSmall : [979,3]
			});
		/*END PARTNER LOGO*/
		
		/*START TESTIMONIAL JS*/
			$('.carousel').carousel({
				interval:5000,
				pause:'false',
			});
		/*END TESTIMONIAL JS*/
	
		// Start Owl Carousel for Testimonials	
			var testiCarousel = $('.testimonials_carousel');
			testiCarousel.owlCarousel({
				loop:true,
				autoplay:false,
				dots:false,
				nav: true,
				navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right'></i>"],
				items:1		
			});	
		// Start Owl Carousel for Testimonials	

		/*  Stellar for background scrolling  */
			(function () {

				if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
				 
				} else {
					$(window).stellar({
						horizontalScrolling: false,
						responsive: true
					});
				}

			}());
		/* End Stellar for background scrolling  */		
	});		
})(jQuery);


  


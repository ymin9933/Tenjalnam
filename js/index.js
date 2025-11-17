$(function(){

  /* ------ header ------ */
  /* ------ Sidemenu_box ------ */
  $(".s_inner>li").on({
        });
        /* ham_bar / close_btn  */
        $(".ham_bar").on('click',function(){
          $(".Sidemenu_box").stop().fadeIn(250)
        });

        $(".close_btn").on('click',function(){
          $(".Sidemenu_box").stop().fadeOut(200)
        });
        /* m_t > s_t */
        // 메인 메뉴 (.m_t) 클릭 이벤트
    $(".m_t").on('click', function(e) {
        e.preventDefault();
        
        var $this = $(this);
        var $parentLi = $this.parent('li');
        var $subMenu = $parentLi.find('.Sub_menu, .Nested_menu').first();
        var $arrow = $this.find('.btn img');
        
        // 다른 메인 메뉴들 닫기
        $('.m_t').not($this).each(function() {
            var $otherParent = $(this).parent('li');
            var $otherSubMenu = $otherParent.find('.Sub_menu, .Nested_menu').first();
            var $otherArrow = $(this).find('.btn img');
            
            if ($otherSubMenu.is(':visible')) {
                $otherSubMenu.stop().slideUp(250);
                $otherArrow.removeClass('rotated');
                $otherParent.removeClass('active');
                
                // 하위 서브메뉴들도 모두 닫기
                $otherParent.find('.Nested_menu').stop().slideUp(250);
                $otherParent.find('.s_t .btn img').removeClass('rotated');
                $otherParent.find('.s_t').parent('li').removeClass('active');
            }
        });
        
        // 현재 메뉴 토글
        if ($subMenu.length > 0) {
            if ($subMenu.is(':visible')) {
                // 메뉴 닫기
                $subMenu.stop().slideUp(250);
                $arrow.removeClass('rotated');
                $parentLi.removeClass('active');
                
                // 하위 서브메뉴들도 모두 닫기
                $parentLi.find('.Nested_menu').stop().slideUp(250);
                $parentLi.find('.s_t .btn img').removeClass('rotated');
                $parentLi.find('.s_t').parent('li').removeClass('active');
            } else {
                // 메뉴 열기
                $subMenu.stop().slideDown(250);
                $arrow.addClass('rotated');
                $parentLi.addClass('active');
            }
        }
    });
    
    // 서브 메뉴 (.s_t) 클릭 이벤트
    // 메인 메뉴 클릭 이벤트 (1단계 메뉴)
$(".Submenu_box > li > a").on('click', function(e) {
    var $this = $(this);
    var $parentLi = $this.parent('li');
    var $subMenu = $parentLi.find('.Sub_menu');
    
    // Sub_menu가 있는 경우 (스토어 메뉴)
    if ($subMenu.length > 0) {
        e.preventDefault();
        
        // 다른 메인 메뉴들 닫기
        $this.closest('.Submenu_box').find('> li').not($parentLi).each(function() {
            var $otherSub = $(this).find('.Sub_menu');
            var $otherNested = $(this).find('.Nested_menu');
            
            if ($otherSub.is(':visible')) {
                $otherSub.stop().slideUp(250);
                $(this).removeClass('active');
            }
            if ($otherNested.is(':visible')) {
                $otherNested.stop().slideUp(250);
                $(this).removeClass('active');
            }
        });
        
        // 현재 Sub_menu 토글
        if ($subMenu.is(':visible')) {
            $subMenu.stop().slideUp(250);
            $parentLi.removeClass('active');
        } else {
            $subMenu.stop().slideDown(250);
            $parentLi.addClass('active');
        }
    }
    // Nested_menu가 있는 경우 (다른 메뉴들)
    else {
        var $nestedMenu = $parentLi.find('.Nested_menu');
        if ($nestedMenu.length > 0) {
            e.preventDefault();
            
            // 다른 메뉴들 닫기
            $this.closest('.Submenu_box').find('> li').not($parentLi).each(function() {
                var $otherSub = $(this).find('.Sub_menu');
                var $otherNested = $(this).find('.Nested_menu');
                
                if ($otherSub.is(':visible')) {
                    $otherSub.stop().slideUp(250);
                    $(this).removeClass('active');
                }
                if ($otherNested.is(':visible')) {
                    $otherNested.stop().slideUp(250);
                    $(this).removeClass('active');
                }
            });
            
            // 현재 Nested_menu 토글
            if ($nestedMenu.is(':visible')) {
                $nestedMenu.stop().slideUp(250);
                $parentLi.removeClass('active');
            } else {
                $nestedMenu.stop().slideDown(250);
                $parentLi.addClass('active');
            }
        }
    }
});

// 서브 메뉴 클릭 이벤트 (2단계 메뉴 - 스토어 하위)
// 메인 메뉴 클릭 이벤트 (1단계 메뉴)
$(".Submenu_box > li > a").on('click', function(e) {
    var $this = $(this);
    var $parentLi = $this.parent('li');
    var $subMenu = $parentLi.find('.Sub_menu');
    
    // Sub_menu가 있는 경우 (스토어 메뉴)
    if ($subMenu.length > 0) {
        e.preventDefault();
        
        // 다른 메인 메뉴들 닫기
        $this.closest('.Submenu_box').find('> li').not($parentLi).each(function() {
            var $otherSub = $(this).find('.Sub_menu');
            var $otherNested = $(this).find('.Nested_menu');
            
            if ($otherSub.is(':visible')) {
                $otherSub.stop().slideUp(250);
                $(this).removeClass('active');
            }
            if ($otherNested.is(':visible')) {
                $otherNested.stop().slideUp(250);
                $(this).removeClass('active');
            }
        });
        
        // 현재 Sub_menu 토글
        if ($subMenu.is(':visible')) {
            $subMenu.stop().slideUp(250);
            $parentLi.removeClass('active');
        } else {
            $subMenu.stop().slideDown(250);
            $parentLi.addClass('active');
        }
    }
    // Nested_menu가 있는 경우 (다른 메뉴들)
    else {
        var $nestedMenu = $parentLi.find('.Nested_menu');
        if ($nestedMenu.length > 0) {
            e.preventDefault();
            
            // 다른 메뉴들 닫기
            $this.closest('.Submenu_box').find('> li').not($parentLi).each(function() {
                var $otherSub = $(this).find('.Sub_menu');
                var $otherNested = $(this).find('.Nested_menu');
                
                if ($otherSub.is(':visible')) {
                    $otherSub.stop().slideUp(250);
                    $(this).removeClass('active');
                }
                if ($otherNested.is(':visible')) {
                    $otherNested.stop().slideUp(250);
                    $(this).removeClass('active');
                }
            });
            
            // 현재 Nested_menu 토글
            if ($nestedMenu.is(':visible')) {
                $nestedMenu.stop().slideUp(250);
                $parentLi.removeClass('active');
            } else {
                $nestedMenu.stop().slideDown(250);
                $parentLi.addClass('active');
            }
        }
    }
});

// 서브 메뉴 클릭 이벤트 (2단계 메뉴 - 스토어 하위)
$(".Sub_menu > li > a").on('click', function(e) {
    var $this = $(this);
    var $parentLi = $this.parent('li');
    var $nestedMenu = $parentLi.find('.Nested_menu');
    
    // Nested_menu가 있는 경우만 토글
    if ($nestedMenu.length > 0) {
        e.preventDefault();
        
        // 같은 Sub_menu 내의 다른 항목들 닫기
        $this.closest('.Sub_menu').find('> li').not($parentLi).each(function() {
            var $otherNested = $(this).find('.Nested_menu');
            if ($otherNested.is(':visible')) {
                $otherNested.stop().slideUp(250);
                $(this).removeClass('active');
            }
        });
        
        // 현재 Nested_menu 토글
        if ($nestedMenu.is(':visible')) {
            $nestedMenu.stop().slideUp(250);
            $parentLi.removeClass('active');
        } else {
            $nestedMenu.stop().slideDown(250);
            $parentLi.addClass('active');
        }
    }
});
    
    // 초기 상태: 모든 서브메뉴 숨기기
    $('.Sub_menu, .Nested_menu').hide();
    
    // 화살표 회전 애니메이션을 위한 CSS 클래스
    $('<style>')
        .text('.btn img { transition: transform 0.25s ease; } .btn img.rotated { transform: rotate(180deg); }')
        .appendTo('head');
  /* ------ main_slide ------ */
  var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1.2,
      spaceBetween: 20,
      centeredSlides: true,
      grabCursor: true,
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        575: {
          slidesPerView: 1.2,
          spaceBetween: 15,
        },
        768: {
          slidesPerView: 1.4,
          spaceBetween: 25,
        },
        1024: {
          slidesPerView: 1.6,
          spaceBetween: 30,
        },
        1440: {
          slidesPerView: 1.8,
          spaceBetween: 40,
        },
      },
    });
  
  /* ------ Categories ------ */
   const $slider = $('.categories-slider');
            const $cards = $('.category-card');
            const $prevBtn = $('.nav-btn.prev');
            const $nextBtn = $('.nav-btn.next');
            
            let currentPos = 0;
            const cardWidth = 230; // 카드 너비 + gap
            const slideAmount = cardWidth * 2; // 2개씩 슬라이드
            
            // 최대 스크롤 계산
            function getMaxScroll() {
                const containerWidth = $('.right-section').width();
                const visibleCards = Math.floor(containerWidth / cardWidth);
                return Math.max(0, ($cards.length - visibleCards) * cardWidth);
            }
            
            // 슬라이더 위치 업데이트
            function updateSlider() {
                const maxScroll = getMaxScroll();
                currentPos = Math.max(-maxScroll, Math.min(0, currentPos));
                
                $slider.css('transform', `translateX(${currentPos}px)`);
                $prevBtn.prop('disabled', currentPos >= 0);
                $nextBtn.prop('disabled', Math.abs(currentPos) >= maxScroll);
            }
            
            // 버튼 클릭 이벤트
            $prevBtn.on('click', function() {
                currentPos += slideAmount;
                updateSlider();
            });
            
            $nextBtn.on('click', function() {
                currentPos -= slideAmount;
                updateSlider();
            });
            
            // 키보드 네비게이션
            $(document).on('keydown', function(e) {
                if (e.key === 'ArrowLeft') $prevBtn.click();
                if (e.key === 'ArrowRight') $nextBtn.click();
            });
            
            // 터치/드래그 지원
            let startX = 0;
            let isDragging = false;
            
            $slider.on('mousedown touchstart', function(e) {
                isDragging = true;
                startX = e.type.includes('mouse') ? e.clientX : e.originalEvent.touches[0].clientX;
                $slider.css('cursor', 'grabbing');
            });
            
            $(document).on('mousemove touchmove', function(e) {
                if (!isDragging) return;
                e.preventDefault();
                
                const currentX = e.type.includes('mouse') ? e.clientX : e.originalEvent.touches[0].clientX;
                const diff = startX - currentX;
                
                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        $nextBtn.click();
                    } else {
                        $prevBtn.click();
                    }
                    isDragging = false;
                }
            });
            
            $(document).on('mouseup touchend', function() {
                isDragging = false;
                $slider.css('cursor', '');
            });
            
            // 리사이즈 처리 (디바운스)
            let resizeTimer;
            $(window).on('resize', function() {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(function() {
                    currentPos = 0;
                    updateSlider();
                }, 250);
            });
            
            // 초기화
            updateSlider();

  /* ------ footer ------ */
  /* top_btn */
  $(window).on('scroll',function(){
          let w = $(window).scrollTop()
          console.log(w)

          if(w>100){
            $(".top_btn").fadeIn();
          } else {
            $(".top_btn"). fadeOut();
          }
        });

        // 탑버튼 위로 올라가게 하는 방법
        $(".top_btn").on('click',function(){
          $(window).scrollTop(0)
        })
});
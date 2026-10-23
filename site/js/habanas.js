/*! 타임카운터 JS : 상품디스플레이에 적용 [ 팝업카운트는 plugins.js에 적용 ]
 * The Final Countdown for jQuery v2.2.0 (http://hilios.github.io/jQuery.countdown/)
 * Copyright (c) 2016 Edson Hilios
 */
!function(a){"use strict";"function"==typeof define&&define.amd?define(["jquery"],a):a(jQuery)}(function(a){"use strict";function b(a){if(a instanceof Date)return a;if(String(a).match(g))return String(a).match(/^[0-9]*$/)&&(a=Number(a)),String(a).match(/\-/)&&(a=String(a).replace(/\-/g,"/")),new Date(a);throw new Error("Couldn't cast `"+a+"` to a date object.")}function c(a){var b=a.toString().replace(/([.?*+^$[\]\\(){}|-])/g,"\\$1");return new RegExp(b)}function d(a){return function(b){var d=b.match(/%(-|!)?[A-Z]{1}(:[^;]+;)?/gi);if(d)for(var f=0,g=d.length;f<g;++f){var h=d[f].match(/%(-|!)?([a-zA-Z]{1})(:[^;]+;)?/),j=c(h[0]),k=h[1]||"",l=h[3]||"",m=null;h=h[2],i.hasOwnProperty(h)&&(m=i[h],m=Number(a[m])),null!==m&&("!"===k&&(m=e(l,m)),""===k&&m<10&&(m="0"+m.toString()),b=b.replace(j,m.toString()))}return b=b.replace(/%%/,"%")}}function e(a,b){var c="s",d="";return a&&(a=a.replace(/(:|;|\s)/gi,"").split(/\,/),1===a.length?c=a[0]:(d=a[0],c=a[1])),Math.abs(b)>1?c:d}var f=[],g=[],h={precision:100,elapse:!1,defer:!1};g.push(/^[0-9]*$/.source),g.push(/([0-9]{1,2}\/){2}[0-9]{4}( [0-9]{1,2}(:[0-9]{2}){2})?/.source),g.push(/[0-9]{4}([\/\-][0-9]{1,2}){2}( [0-9]{1,2}(:[0-9]{2}){2})?/.source),g=new RegExp(g.join("|"));var i={Y:"years",m:"months",n:"daysToMonth",d:"daysToWeek",w:"weeks",W:"weeksToMonth",H:"hours",M:"minutes",S:"seconds",D:"totalDays",I:"totalHours",N:"totalMinutes",T:"totalSeconds"},j=function(b,c,d){this.el=b,this.$el=a(b),this.interval=null,this.offset={},this.options=a.extend({},h),this.instanceNumber=f.length,f.push(this),this.$el.data("countdown-instance",this.instanceNumber),d&&("function"==typeof d?(this.$el.on("update.countdown",d),this.$el.on("stoped.countdown",d),this.$el.on("finish.countdown",d)):this.options=a.extend({},h,d)),this.setFinalDate(c),this.options.defer===!1&&this.start()};a.extend(j.prototype,{start:function(){null!==this.interval&&clearInterval(this.interval);var a=this;this.update(),this.interval=setInterval(function(){a.update.call(a)},this.options.precision)},stop:function(){clearInterval(this.interval),this.interval=null,this.dispatchEvent("stoped")},toggle:function(){this.interval?this.stop():this.start()},pause:function(){this.stop()},resume:function(){this.start()},remove:function(){this.stop.call(this),f[this.instanceNumber]=null,delete this.$el.data().countdownInstance},setFinalDate:function(a){this.finalDate=b(a)},update:function(){if(0===this.$el.closest("html").length)return void this.remove();var b,c=void 0!==a._data(this.el,"events"),d=new Date;b=this.finalDate.getTime()-d.getTime(),b=Math.ceil(b/1e3),b=!this.options.elapse&&b<0?0:Math.abs(b),this.totalSecsLeft!==b&&c&&(this.totalSecsLeft=b,this.elapsed=d>=this.finalDate,this.offset={seconds:this.totalSecsLeft%60,minutes:Math.floor(this.totalSecsLeft/60)%60,hours:Math.floor(this.totalSecsLeft/60/60)%24,days:Math.floor(this.totalSecsLeft/60/60/24)%7,daysToWeek:Math.floor(this.totalSecsLeft/60/60/24)%7,daysToMonth:Math.floor(this.totalSecsLeft/60/60/24%30.4368),weeks:Math.floor(this.totalSecsLeft/60/60/24/7),weeksToMonth:Math.floor(this.totalSecsLeft/60/60/24/7)%4,months:Math.floor(this.totalSecsLeft/60/60/24/30.4368),years:Math.abs(this.finalDate.getFullYear()-d.getFullYear()),totalDays:Math.floor(this.totalSecsLeft/60/60/24),totalHours:Math.floor(this.totalSecsLeft/60/60),totalMinutes:Math.floor(this.totalSecsLeft/60),totalSeconds:this.totalSecsLeft},this.options.elapse||0!==this.totalSecsLeft?this.dispatchEvent("update"):(this.stop(),this.dispatchEvent("finish")))},dispatchEvent:function(b){var c=a.Event(b+".countdown");c.finalDate=this.finalDate,c.elapsed=this.elapsed,c.offset=a.extend({},this.offset),c.strftime=d(this.offset),this.$el.trigger(c)}}),a.fn.countdown=function(){var b=Array.prototype.slice.call(arguments,0);return this.each(function(){var c=a(this).data("countdown-instance");if(void 0!==c){var d=f[c],e=b[0];j.prototype.hasOwnProperty(e)?d[e].apply(d,b.slice(1)):null===String(e).match(/^[$A-Z_][0-9A-Z_$]*$/i)?(d.setFinalDate.call(d,e),d.start()):a.error("Method %s does not exist on jQuery.countdown".replace(/\%s/gi,e))}else new j(this,b[0],b[1])})}});




    // 모바일 사이즈 상단메뉴 검색아이콘 토글
    $("#m-search").click(function(){
        $(".searchBox").slideToggle();
    });

    // Topbar Hide
    $('#top-bar').on('click','#close-bar',function(){
        $(this).parents('#top-bar').slideUp(300);
        $('body').css('padding-top',0);
    })



	// id="hb_description" 상품리스트 공통관리
	// 할인판매가가 없을경우에 디스크립션 높이값을 맞추기 위해서 추가
    // #hb_description에 li-Heightsize값을 주고 할인판매가가 있을경우에만 liHeightsize값을 none처리
	// $('#hb_description.hb_desc_box li span:contains(할인판매가)').closest('ul').find('.liHeightsize').addClass("displaynone");

    // 우측퀵메뉴 Collapse 
    // $('#sidebarCollapse').on('click', function () {
    //     $('#side_right').toggleClass('active');
    // }); 
    $(document).ready(function(e) {

        $("#right-fix-close").click(function(){
            if( $('#side_right').css("right") == "0px"){
                hideRight();
            }else{
                showRight();
            };
        });

        if ($.cookie('rightFix') == 'true') { // Test cookie
            $('#side_right').css("right","0px");
            $("#right-fix-close img").attr("src","/web/upload/hb/icon/side_right_icon1.png");
        }else{
            $('#side_right').css("right","-100px");
            $("#right-fix-close img").attr("src","/web/upload/hb/icon/side_right_icon2.png");
        }

    });
    function hideRight() {
        $('#side_right').animate({right: '-100px'}, {duration: 250}, function() {
        });
        $("#right-fix-close img").attr("src","/web/upload/hb/icon/side_right_icon2.png");
        $.cookie('rightFix', false, { expires: 7, path: '/' });

    }
    function showRight() {
        $('#side_right').animate({right: '0px'}, {duration: 250}, function() {
        });
        $("#right-fix-close img").attr("src","/web/upload/hb/icon/side_right_icon1.png");
        $.cookie('rightFix', true, { expires: 7, path: '/' });

    }






	// 상품분류 디스크립션 ul을 overflow:hidden; 처리함에 따라 할인기간정보 레이어가 노출되지 않는것을 방지하기 위해 추가함
	// overflow:hidden; 처리한 이유는 상품요약 / 상품간략설명 라인이 길어질경우에 전체 li 박스모델 길이가 틀어지는 것을 방지하기위해 40px로 고정함
	$( "div.discountPeriod" ).closest( "li" ).css( "overflow", "visible" );




	// 상품분류 리스트페이지 column 아이콘
	// 디폴트로 상품분류 list.html에 상품반복 <div>에 col-6 col-lg-3 존재하여 최초 로드시 레이아웃을 설정함
	// 컬럼변형 버튼을 클릭시에 강제로 적용이 되는 부분으로 버튼클릭후 브라우져화면을 줄여도 유지될수 밖에 없음.

    $(".btn-col6").click(function () {
        $(".col-change").removeClass("col-3 col-4 col-6 col-12  col-lg-3").addClass("col-2");
        $("#hb_sort-col li span").removeClass("active-1 active-2 active-3 active-4").addClass("active-6");
    });
    $(".btn-col4").click(function () {
        $(".col-change").removeClass("col-2 col-4 col-6 col-12  col-lg-3").addClass("col-3");
        $("#hb_sort-col li span").removeClass("active-1 active-2 active-3 active-6").addClass("active-4");
    });

    $(".btn-col3").click(function () {
        $(".col-change").removeClass("col-2 col-3 col-6 col-12  col-lg-3").addClass("col-4");
        $("#hb_sort-col li span").removeClass("active-1 active-2 active-4 active-6").addClass("active-3");
    });

    $(".btn-col2").click(function () {
        $(".col-change").removeClass("col-2 col-3 col-4 col-12  col-lg-3").addClass("col-6");
        $("#hb_sort-col li span").removeClass("active-1 active-3 active-4 active-6").addClass("active-2");
    });

    $(".btn-col1").click(function () {
        $(".col-change").removeClass("col-2 col-3 col-4 col-6  col-lg-3").addClass("col-12");
        $("#hb_sort-col li span").removeClass("active-2 active-3 active-4 active-6").addClass("active-1");
    });


/* 매치미디어 쿼리로 컬럼변형을 할경우 모바일에서 스크롤시 또는 터치시에 컬럼버튼(btn-col1) 이 풀려버리는 에러가 발생함.

    $(window).resize(function() {
        if (window.matchMedia('(max-width: 992px)').matches) {
            $(".col-change").removeClass("col-2 col-3 col-6 col-12").addClass("col-4");
            $("#hb_sort-col li span").removeClass("active-1 active-2 active-3 active-4 active-6");
        }
    });

    $(window).resize(function() {
        if (window.matchMedia('(max-width: 580px)').matches) {
            $(".col-change").removeClass("col-2 col-3 col-4 col-12").addClass("col-6");
            $("#hb_sort-col li span").removeClass("active-1 active-2 active-3 active-4 active-6");
        }
    });

 */



    //상품분류 리스트 상품정보표시관리자
    $(function() {
		$(".hb_desc_box ul li span:contains(소비자가)").parents('li').addClass('list-customer-price'); 
        $(".hb_desc_box ul li span:contains(판매가)").parents('li').addClass('list-prod-price'); 
        $(".hb_desc_box ul li span:contains(할인판매가)").parents('li').addClass('list-sale-price'); 
        $(".hb_desc_box ul li span:contains(할인판매가)").css({"color": "#999", "font-size": "11px", "font-weight": "normal", "letter-spacing": "-1px"});
        $(".hb_desc_box ul li>span span:contains(%)").parent().addClass('sale-mark'); //세일마크 자동형desc
        $('.hb_prodrecom_price > span:contains(%)').addClass('sale-icon-01'); //세일마크 수동형desc
        $(".hb_desc_box ul li span:contains(비디오링크)").closest('li').addClass('videolink'); 
        //$(".hb_desc_box ul li span:contains(비디오링크)").closest('li').css({"display": "none", "font-size": "0px"});
    });




	// 메인 탑 슬라이더 마우스오버시 정지 효과 추가
    $(".swiper-container").hover(function() {
        (this).swiper.autoplay.stop();
    }, function() {
        (this).swiper.autoplay.start();
    });




    //상품상세 상품표시관리자 삭제
    $( document ).ready(function() {

        $(".info_title span:contains(수량)").parents('li').addClass('d-none'); // 올드버전 수량노출 막기
        $('#span_product_price_custom').addClass('prod_custom');
        $('#span_product_price_text').addClass('prod_price');
        $('#span_product_price_sale').addClass('prod_sale_price');

        $('.d_info ul li span.info_title span:contains(상품요약정보)').parents('li').addClass('info-title-margin'); 
        $('.d_info ul li span.info_title span:contains(상품요약정보)').addClass('d-none'); 
        $('.d_info ul li>span:contains(소비자가)').addClass('custom-font'); 
        $('.d_info ul li>span:contains(판매가)').addClass('price-font'); 

        $(".d_info ul li>span:contains(할인 기간)").parents('li').before('<div class="d_info_space"></div>');
        $('.d_info ul li>span:contains(할인 기간)').parents('li').addClass('detail-period'); 

        $('.d_info ul li>span:contains(국내·해외배송)').parents('li').before('<div class="d_info_space"></div>');
        $('.d_info ul li>span:contains(국내·해외배송)').addClass('info-title-width'); 
        $('.d_info ul li>span:contains(배송방법)').addClass('info-title-width'); 
        $('.d_info ul li>span:contains(배송비)').addClass('info-title-width delivery-price'); 
        
        // 클래스를 선택할때에는 ".class"
        $(".d_info ul li>span:contains(비디오링크)").closest('li').addClass('videolink-li'); 
        $(".d_info ul li>span:contains(비디오링크)").parents('li').children(".info_cont").addClass('abc12345'); 
        
    });

    //할인판매가가 있을경우 판매가와 소비자가 처리
    $(document).ready(function() {

        if ($('#span_product_price_sale').hasClass("prod_sale_price")) {
            $('#span_product_price_custom').addClass('new_prod_custom d-none');
            $('#span_product_price_custom').removeClass('prod_custom');
            $('.d_info ul li>span:contains(소비자가)').parents('li').addClass('d-none'); 

            $('#span_product_price_text').addClass('new_prod_price');
            $('#span_product_price_text').removeClass('prod_price');
        } else {
            $('#span_product_price_custom').removeClass('new_prod_custom d-none');
            $('#span_product_price_custom').addClass('prod_custom');
            $('.d_info ul li>span:contains(소비자가)').parents('li').removeClass('d-none'); 

            $('#span_product_price_text').removeClass('new_prod_price');
            $('#span_product_price_text').addClass('prod_price');
        }

    });  




    //상품상세 구매후기 첨부이미지 기본경로를 큰이미지 경로로 변경
    $(document).ready(function(){
      $('.add-img1').each(function(){
        var src = $(this).attr('src');
        $(this).attr('src', src.replace('/gallery/','/'));
      });
    });




    //skin_info addclass
    $('#info_close_button').click(function(){
        $('#skin_info').addClass('hb__off');
    });




    // [연구자료] habanas > vertical-menu.html을 사용시 활용

    //    $('.more_slide_open').slideUp();	
    //    $('.more_categories').on('click', function (){
    //        $(this).toggleClass('show');
    //        $('.more_slide_open').slideToggle();
    //    });






    (function(){
        var $this=$('#navCatContent');
        var $full_btn=$('.v_btn');
        var speed=200;

        $full_btn.bind('click',function(e){
            e.stopPropagation();
            if($(this).hasClass('on')){
                $(this).removeClass('on')
                $this.fadeOut(speed);
            }else{
                $(this).addClass('on')
                $this.fadeIn(speed);
            }
        });        

        $('body').bind('click',function(event){  
            if($full_btn.hasClass('on')){
                $full_btn.removeClass('on');
                $this.fadeOut(speed);
            }
        });

    })();














    // 오늘의 추천상품 팝업 스크립트
    cookiedata = document.cookie;    
    if ( cookiedata.indexOf("maindiv_today=done") < 0 ){      
        document.all['popLayer_dimmed'].style.visibility = "visible";
    } 
    else {
        document.all['pop_today'].style.display = "hidden"; 
        document.all['popLayer_dimmed'].style.visibility = "hidden"; 
    }

    function setCookie( name, value, expiredays ) { 
        var todayDate = new Date(); 
        todayDate.setDate( todayDate.getDate() + expiredays );  
        document.cookie = name + "=" + escape( value ) + "; path=/; expires=" + todayDate.toGMTString() + ";" 
    }
    
    function today_closePop() { 
        if ( document.today_pop_form.chkbox2.checked ){ 
            setCookie( "maindiv_today", "done" , 1 ); 
        } 
        document.all['pop_today'].style.visibility = "hidden"; 
        document.all['popLayer_dimmed'].style.visibility = "hidden"; 
    }
    
    function closeLayer() { 
        document.all['pop_today'].style.visibility = "hidden"; 
        document.all['popLayer_dimmed'].style.visibility = "hidden"; 
    }
    
    // 오늘추천팝업 끝
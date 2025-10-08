$('.jd-slider').jdSlider({
    isLoop:true,
    speed:500
})

var toogle=false;
$(document).on("click","#btnSlide",function(){

if(!toogle){
    $(".jd-slider").slideUp("fast");
    $("#btnSlide").html('<i class="fa fa-angle-down bg-info"></i>');
    toogle=true
}else{
        $(".jd-slider").slideDown("fast");
    $("#btnSlide").html('<i class="fa fa-angle-up bg-info"></i>');
    toogle= false
}
})
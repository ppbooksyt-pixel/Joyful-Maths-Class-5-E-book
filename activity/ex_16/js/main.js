var buttonsubmit=false;
var buttonreset=false;
var buttonanswer=false;
var _counter = 0;
function allButtonEnableDisable(){
	if(_counter>=1){
		buttonsubmit = true;
	}
	if(buttonsubmit!=true){
		$('#submitBTN').css({'cursor': 'not-allowed'});
		$('#submitBTN').css({'opacity': 0.8});
		$('#submitBTN').attr("disabled", true);

		//$('#AnswerBTN').css({'cursor': 'not-allowed'});
		//$('#AnswerBTN').css({'opacity': 0.8});
		//$('#AnswerBTN').attr("disabled", true);

	}
	else{
		$('#submitBTN').css({'cursor': 'pointer'});
		$('#submitBTN').css({'opacity': 1.0});
		$('#submitBTN').removeAttr("disabled");
	}
}

function init() {
	_counter = 0;
	var dropSequence=[];
	var sequenceOrder =[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21];
	var sqnc=false;
	buttonsubmit=false;
	allButtonEnableDisable();
	var _click1 = _click2 = _click3 = _click4 = _click5 = _click6 = _click7 = _click8 = _click9 = _click10 = _click11 = _click12 = _click13 = _click14 =_click15 =_click16 =_click17 =_click18 =_click19=_click20=_click21=false;

	for(_i=0;_i<=20;_i++){
		$('#W'+_i).hide();
		$('#R'+_i).hide();
		$('#t'+_i).hide();
		$("#click-"+_i).css("color","#6d6d6d");
	}
	$("#status").hide();
//===========================================
$("#click-1").click(function (){
	if(_click2){
		//return;
	}
	_click1 = true;
	_click2 = false;
	_click3 = false;
	_click4 = false;
	$("#t1").show();
	$("#t2").hide();
	$("#t3").hide();
	$("#t4").hide();
	//$(this).css('src','images/yy.png');
	_counter++;
	allButtonEnableDisable();
	//alert("click1: "+_click1+"::::::"+"click2: "+_click2);
})
$("#click-2").click(function (){
	if(_click3){
		//return;
	}
	_click2 = true;
	_click1 = false;
	_click3 = false;
	_click4 = false;
	$("#t2").show();
	$("#t1").hide();
	$("#t3").hide();
	$("#t4").hide();
	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();
	//alert("click1: "+_click1+"::::::"+"click2: "+_click2);
})
$("#click-3").click(function (){
	if(_click4){
		//return;
	}
	_click3 = true;
	_click1 = false;
	_click2 = false;
	_click4 = false;
	$("#t3").show();
	$("#t1").hide();
	$("#t2").hide();
	$("#t4").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();
})

$("#click-4").click(function (){
	if(_click5){
		//return;
	}
	_click4 = true;
	_click3 = false;
	_click2 = false;
	_click1 = false;
	$("#t4").show();
	$("#t3").hide();
	$("#t2").hide();
	$("#t1").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();
})

$("#click-5").click(function (){
	if(_click6){
		//return;
	}
	_click5 = true;
	_click6 = false;
	_click7 = false;
	_click8 = false;
	$("#t5").show();
	$("#t6").hide();
	$("#t7").hide();
	$("#t8").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();
})

$("#click-6").click(function (){
	if(_click7){
		//return;
	}
	_click6 = true;
	_click5 = false;
	_click7 = false;
	_click8 = false;
	$("#t6").show();
	$("#t5").hide();
	$("#t7").hide();
	$("#t8").hide();
	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();
})

$("#click-7").click(function (){
	if(_click8){
		//return;
	}
	_click7 = true;
	_click8 = false;
	_click5 = false;
	_click6 = false;
	$("#t7").show();
	$("#t5").hide();
	$("#t6").hide();
	$("#t8").hide();
	
	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})

$("#click-8").click(function (){
	if(_click9){
		//return;
	}
	_click8 = true;
	_click7 = false;
	_click5 = false;
	_click6 = false;
	$("#t8").show();
	$("#t7").hide();
	$("#t5").hide();
	$("#t6").hide();
	
	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})

$("#click-9").click(function (){
		
	if(_click10){
		//return;
	}
	_click9 = true;
	_click10 = false;
	_click11 = false;
	_click12 = false;
	$("#t9").show();
	$("#t10").hide();
	$("#t11").hide();
	$("#t12").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})

$("#click-10").click(function (){
	if(_click11){
		//return;
	}
	_click10 = true;
	_click11 = false;
	_click12 = false;
	_click9 = false;
	$("#t10").show();
	$("#t11").hide();
	$("#t12").hide();
	$("#t9").hide();
	
	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})
$("#click-11").click(function (){
	if(_click12){
		//return;
	}
	_click11 = true;
	_click12 = false;
	_click10 = false;
	_click9 = false;
	$("#t11").show();
	$("#t12").hide();
	$("#t10").hide();
	$("#t9").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})
$("#click-12").click(function (){
	if(_click13){
		//return;
	}
	_click12 = true;
	_click11 = false;
	_click10 = false;
	_click9 = false;
	$("#t12").show();
	$("#t11").hide();
	$("#t10").hide();
	$("#t9").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})

$("#click-13").click(function (){
	if(_click14){
		//return;
	}
	_click13 = true;
	_click14 = false;
	_click15 = false;
	_click16 = false;
	$("#t13").show();
	$("#t14").hide();
	$("#t15").hide();
	$("#t16").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})
$("#click-14").click(function (){
	if(_click15){
		//return;
	}
	_click14 = true;
	_click15 = false;
	_click16 = false;
	_click13 = false;
	$("#t14").show();
	$("#t15").hide();
	$("#t16").hide();
	$("#t13").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})
$("#click-15").click(function (){
	if(_click16){
		//return;
	}
	_click15 = true;
	_click16 = false;
	_click14 = false;
	_click13 = false;
	$("#t15").show();
	$("#t16").hide();
	$("#t14").hide();
	$("#t13").hide();
	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();
})
$("#click-16").click(function (){
	if(_click17){
		//return;
	}
	_click16 = true;
	_click15 = false;
	_click14 = false;
	_click13 = false;
	$("#t16").show();
	$("#t15").hide();
	$("#t14").hide();
	$("#t13").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();
})
$("#click-17").click(function (){
	if(_click18){
		//return;
	}
	_click17 = true;
	_click18 = false;
	_click19 = false;
	_click20 = false;
	$("#t17").show();
	$("#t18").hide();
	$("#t19").hide();
	$("#t20").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})
$("#click-18").click(function (){
	if(_click19){
		//return;
	}
	_click18 = true;
	_click17 = false;
	_click19 = false;
	_click20 = false;
	$("#t18").show();
	$("#t17").hide();
	$("#t19").hide();
	$("#t20").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})

$("#click-19").click(function (){
	if(_click20){
		//return;
	}
		
	_click19 = true;
	_click18 = false;
	_click17 = false;
	_click20 = false;
	$("#t19").show();
	$("#t18").hide();
	$("#t17").hide();
	$("#t20").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();

})
$("#click-20").click(function (){
	if(_click21){
		//return;
	}
		
	_click20 = true;
	_click19 = false;
	_click18 = false;
	_click17 = false;
	$("#t20").show();
	$("#t19").hide();
	$("#t18").hide();
	$("#t17").hide();

	//$(this).css("color","#d00d0d");
	_counter++;
	allButtonEnableDisable();
})

//////////////////////////////////////////////////////////////

$('#submitBTN').click(function(){
	buttonanswer = true;
	//alert("checkDrp1Src: "+checkDrp1Src+":::"+ "checkDrp2Src: "+checkDrp2Src+":::"+ "checkDrp3Src: "+checkDrp3Src+":::"+ "checkDrp4Src: "+checkDrp4Src+":::")

	if(_click1==true){
		$("#W1").show();
		$("#R1").hide();
	}
	if(_click2==true){ 
		$("#R1").show();
		$("#W1").hide();
	}
	if(_click3==true){
		$("#W1").show();
		$("#R1").hide();
	}
	if(_click4==true){
		$("#W1").show();
		$("#R1").hide();
	}
	if(_click5==true){
		$("#R2").show();
		$("#W2").hide();
	}
	if(_click6==true){
		$("#W2").show();
		$("#R2").hide();
	}	
	if(_click7==true){
		$("#W2").show();
		$("#R2").hide();
	}
	if(_click8==true){
		$("#W2").show();
		$("#R2").hide();
	}
	if(_click9==true){
		$("#W3").show();
		$("#R3").hide();
	}
	if(_click10==true){
		$("#R3").show();
		$("#W3").hide();
	}
	if(_click11==true){
		$("#W3").show();
		$("#R3").hide();
	}
	if(_click12==true){
		$("#W3").show();
		$("#R3").hide();
	}
	if(_click13==true){
		$("#W4").show();
		$("#R4").hide();
	}
	if(_click14==true){
		$("#W4").show();
		$("#R4").hide();
	}
	if(_click15==true){
		$("#R4").show();
		$("#W4").hide();
	}
	if(_click16==true){
		$("#W4").show();
		$("#R4").hide();
	}
	if(_click17==true){
		$("#W5").show();
		$("#W5").hide();
	}
	if(_click18==true){
		$("#R5").show();
		$("#W5").hide();
	}
	if(_click19==true){
		$("#W5").show();
		$("#R5").hide();
	}
	if(_click20==true){
		$("#W5").show();
		$("#R5").hide();
	}
})


$('.ok').click(function(){
	init();
})

$('#ResetBTN').click(function(){
	init();
})

$('#AnswerBTN').click(function(){
	if(buttonanswer!=true){
		//return;
	}
	for(_i=0;_i<=20;_i++){
		$('#t'+_i).hide();
		$('#W'+_i).hide();
		$('#R'+_i).hide();
	}

	buttonsubmit=false;
	_counter = 0;
	allButtonEnableDisable();
		$('#t2').show();
		$('#t5').show();
		$('#t10').show();
		$('#t15').show();
		$('#t18').show();
})

function compareVariable(a,b,c) {
    return ((a == b) || (b == c) || (a == c));
}

}
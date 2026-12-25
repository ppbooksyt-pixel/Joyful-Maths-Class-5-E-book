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
	var sequenceOrder =[1,2,3,4,5,6];
	var sqnc=false;
	buttonsubmit=false;
	allButtonEnableDisable();
	
	$("#drp-1").html("");
	$("#drp-2").html("");
	$("#drp-3").html("");
	$("#drp-4").html("");
	$("#drp-5").html("");
	$("#drp-6").html("");

	var _drp1 = _drp2 = _drp3 = _drp4 = _drp5 = _drp6 =false;

	for(_i=0;_i<=6;_i++){
		$('#opt-'+_i).css("z-index","1");
		$('#W'+_i).hide();
		$('#R'+_i).hide();
		$('#opt-1'+_i).css('opacity', "0.6");
	}
	$("#status").hide();
	allButtonEnableDisable();

	$('#drp-1').droppable(
	{
		drop: function( event, ui ) {
			dropSequence.push(1);
			if (!_drp1){
			_counter++;
			allButtonEnableDisable();
        	var currentId = $(ui.draggable).attr('id');
        	var currentIdText = $(ui.draggable).html();
			$("#drp-1").html(currentIdText);
			// $('#opt-1').css('opacity', "0.6");
			_drp1 = true;		
        }
		}
	});

	$('#drp-2').droppable(
	{

		drop: function( event, ui ) {
			dropSequence.push(2);
			if (!_drp2){
			_counter++;
			allButtonEnableDisable();
        	var currentId = $(ui.draggable).attr('id');
        	var currentIdText = $(ui.draggable).html();
			$("#drp-2").html(currentIdText);
			_drp2 = true;
        }
		}
	});

	$('#drp-3').droppable(
	{
		drop: function( event, ui ) {
			dropSequence.push(3);
			if (!_drp3){
			_counter++;
			allButtonEnableDisable();
        	var currentId = $(ui.draggable).attr('id');
        	var currentIdText = $(ui.draggable).html();
			$("#drp-3").html(currentIdText);
			_drp3 = true;
        }
		}
	});

	$('#drp-4').droppable(
	{
		drop: function( event, ui ) {
			dropSequence.push(4);
			if (!_drp4){
			_counter++;
			allButtonEnableDisable();
        	var currentId = $(ui.draggable).attr('id');
        	var currentIdText = $(ui.draggable).html();
			$("#drp-4").html(currentIdText);
			_drp4 = true;
        }
		}
	});	

	$('#drp-5').droppable(
	{
		drop: function( event, ui ) {
			dropSequence.push(5);
			if (!_drp5){
			_counter++;
			allButtonEnableDisable();
        	var currentId = $(ui.draggable).attr('id');
        	var currentIdText = $(ui.draggable).html();
			$("#drp-5").html(currentIdText);
			_drp5 = true;
        }
		}
	});
	
	
	$('#drp-6').droppable(
	{
		drop: function( event, ui ) {
			dropSequence.push(6);
			if (!_drp6){
			_counter++;
			allButtonEnableDisable();
        	var currentId = $(ui.draggable).attr('id');
        	var currentIdText = $(ui.draggable).html();
			$("#drp-6").html(currentIdText);
			_drp6 = true;
        }
		}
	});
	
	////alert("ok.....");

    $('#opt-1').draggable(
		
	{
		revert: true,
		start: function(event, ui) {},
		drop: function(event, ui){}
	}
	);
	
	$('#opt-2').draggable(
	{
		revert: true,
		start: function(event, ui) {
			ui.helper.data('dropped', false);
		},
		drop: function(event, ui)
		{
			////alert('stop: dropped=' + ui.helper.data('dropped'));
		}
	});

	$('#opt-3').draggable(
	{
		revert: true,
		start: function(event, ui) {
			ui.helper.data('dropped', false);
		},
		drop: function(event, ui)
		{
			////alert('stop: dropped=' + ui.helper.data('dropped'));
		}
	});

	$('#opt-4').draggable(
	{
		revert: true,
		start: function(event, ui) {
			ui.helper.data('dropped', false);
		},
		drop: function(event, ui)
		{
			////alert('stop: dropped=' + ui.helper.data('dropped'));			
		}
	});
	
	$('#opt-5').draggable(
	{
		revert: true,
		start: function(event, ui) {
			ui.helper.data('dropped', false);
		},
		drop: function(event, ui)
		{
			////alert('stop: dropped=' + ui.helper.data('dropped'));			
		}
	});

	$('#opt-6').draggable(
	{
		revert: true,
		start: function(event, ui) {
			ui.helper.data('dropped', false);
		},
		drop: function(event, ui)
		{
			////alert('stop: dropped=' + ui.helper.data('dropped'));			
		}
	});

//==============================================================================
$('#submitBTN').click(function(){
	
	buttonanswer = true;
	//$("#status").show();
	$('#AnswerBTN').css({'cursor': 'pointer'});
	$('#AnswerBTN').css({'opacity': 1.0});
	$('#AnswerBTN').removeAttr("disabled");
	// $('.drag').css('opacity', "0.6");
	//alert("check1: "+check1+":::"+"check2: "+check2+":::"+"check3: "+check3 +":::"+"check4: "+check4+":::"+"check5: "+check5+"check6: "+check6);
	var check1=$("#drp-1").html();
	var check2=$("#drp-2").html();

	var check3=$("#drp-3").html();
	var check4=$("#drp-4").html();

	var check5=$("#drp-5").html();
	var check6=$("#drp-6").html();

	if(_drp1 || _drp1){
		if(check1=="2 years 2 months"){
			$("#R1").show();
			$("#W1").hide();
		}
		else{
			$("#R1").hide();
			$("#W1").show();
		}
	}
	if(_drp2 || _drp2){
		if(check2=="Jaspreet; 6 months"){
			$("#R2").show();
			$("#W2").hide();
		}
		else{
			$("#R2").hide();
			$("#W2").show();
		}
	}
	if(_drp3 || _drp3){
		if(check3=="5 years 9 months"){
			$("#R3").show();
			$("#W3").hide();
		}
		else{
			$("#R3").hide();
			$("#W3").show();
		}
	}
	if(_drp4 || _drp4){

		if(check4=="33 years 4 months"){
			$("#R4").show();
			$("#W4").hide();
		}
		else{
			$("#R4").hide();
			$("#W4").show();
		}
	}
	if(_drp5 || _drp5){
		if(check5=="163"){
			$("#R5").show();
			$("#W5").hide();
		}
		else{
			$("#R5").hide();
			$("#W5").show();
		}
	}
})

$('.ok').click(function(){
	init();
})

$('#ResetBTN').click(function(){
	init();
	document.location.reload(true);
	$('.drag').css('opacity', "1");
})
$('#AnswerBTN').click(function(){
	if(buttonanswer!=true){ }
	$(".rightTick").hide();

	buttonsubmit=false;
	_counter = 0;
	allButtonEnableDisable();
	
	$("#drp-1").html("2 years 2 months");
	$("#drp-2").html("Jaspreet; 6 months");
	$("#drp-3").html("5 years 9 months");
	$("#drp-4").html("33 years 4 months");


	$('.drag').css('opacity', "0.6");
})

function compareVariable(a,b,c) {
    return ((a == b) || (b == c) || (a == c));
}
}
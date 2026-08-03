
let mybutton = document.getElementById("toTopButton");
let TopHeader = document.getElementById("name");
let TopHeaderTextAdditions = ["Programming", "Photography", "Design"];
let Current = "Programming";
let Mode = 0;
let DoReverse = false;

// Top header
function TypingEffectController(){
	if (Current === "Programming"){
		TopHeader.style.color = "#8a00b4";
	}
	
	if (DoReverse){
		DoReverse = false;
		Mode = (Mode + 1) % TopHeaderTextAdditions.length;
		setTimeout(TypingEffectAdd, 900);
	}
	else {
		DoReverse = true;
		setTimeout(TypingEffectRem, 900);
	}
}

if (window.innerWidth >= 0 ){
	TypingEffectController();
}

function TypingEffectAdd(){
	Current = Current + TopHeaderTextAdditions[Mode][Current.length];
	TopHeader.innerHTML = "JOJ" + Current;
	
	if (TopHeaderTextAdditions.includes(Current)){
		setTimeout(TypingEffectController, 100);
	}
	else {
		setTimeout(TypingEffectAdd, 100);
	}
}

function TypingEffectRem(){
	TopHeader.style.color = "#20002a";
	
	Current = Current.slice(0, -1);
	TopHeader.innerHTML = "JOJ" + Current;
	if (Current.length > 0){
		setTimeout(TypingEffectRem, 100);
	}
	else {
		setTimeout(TypingEffectController, 100);
	}
}

// Buttons
function jump(myVal){
	document.body.scrollTop = myVal;
	document.documentElement.scrollTop = myVal;

}

const goToTop = () => {
	document.body.scrollIntoView("smooth");
};

// When the user scrolls down, show the navbar
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
	if ( document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
		console.warn("activated");
		document.getElementById("navbar").style.opacity = "1";
	}
	else {
		document.getElementById("navbar").style.opacity = "0";
	}

}
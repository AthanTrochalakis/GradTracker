var cnvs = document.getElementById("canvas");
var c = cnvs.getContext("2d");

var graphX = 150;
var graphHeight = 350;

const capstone = new Req("Capstone", 1);
const algo = new Req("Algorithms", 1);
const elec = new Req("Electives", 3);
var csReqs = new Array(capstone, algo, elec);
const compSci = new Major("Computer Science", csReqs);

const lang = new Req("Language", 6);
const culture = new Req("Culture", 3);
var japnReqs = new Array(lang, culture);
const japanese = new Major("Japanese", japnReqs);

var majors = new Array(compSci, japanese);

var credits = new Map();
credits.set(capstone, 0);
credits.set(algo, 1);
credits.set(elec, 2);

const newAccount = new Account("flastname", "abc123", "FirstName", "LastName", majors, credits);

function updateHTML(){
	// document.getElementById("name").innerHTML += newAccount.getName();
	// var majorsString = "";
	var newMajors = newAccount.getMajors();
	// for(let i = 1; i < newMajors.length; i++){
	// 	majorsString += newMajors[i].getTitle();
	// 	if(i < newMajors.length - 1){
	// 		majorsString += ", ";
	// 	}
	// }
	// document.getElementById("majors").innerHTML += majorsString;
	var currCredits = newAccount.getCredits();
	var currCreditsSum = 0;
	currCredits.forEach(function(value, key){
		currCreditsSum += value;
	});
	var currNeeded = newAccount.getNeededCredits();
	var neededCreditsSum = 0;
	currNeeded.forEach(function(value, key){
		neededCreditsSum += value;
	});
	var completion = Math.round((currCreditsSum / neededCreditsSum) * 100);
	document.getElementById("completion").innerHTML += completion + "% Completed (" + currCreditsSum + "/" + neededCreditsSum + ")";
	
	cnvs.setAttribute("height", (graphHeight + 110) * newMajors.length);
}

function drawGraphs(){
	var graphY;
	var graphWidth;
	var currNeeded = newAccount.getNeededCredits();
	var currCredits = newAccount.getCredits();
	for(let i = 0; i < majors.length; i++){
		var currMajorNeeded = 0;
		if(majors[i].getReqs() !== "undefined"){
			currMajorNeeded = majors[i].getReqs();
		}
		graphY = 60 + (i * graphHeight) + (i * 100);
		graphWidth = (currMajorNeeded.length * 140) + 20;
		
		var j = 0;
		var currSum = 0;
		var neededSum = 0;
		currMajorNeeded.forEach(function(value, key){
			var barX = graphX + (j * 140) + 20;
			var barFill = 0;
			var currReqCredits = 0;
			if(typeof currCredits.get(value) !== "undefined"){
				currReqCredits = currCredits.get(value)
				barFill = currCredits.get(value) / value.getTarget();
				currSum += currCredits.get(value);
				neededSum += value.getTarget();
			}
			c.fillStyle = "#bbbbbb";
			c.fillRect(barX, graphY, 120, graphHeight);
			c.fillStyle = "#483D8B";
			c.fillRect(barX, graphY + (graphHeight - (graphHeight * barFill)), 120, (graphHeight * barFill));
			c.fillStyle = "black";
			c.font = "18px Arial";
			c.fillText(value.getClassName(), barX, graphY + graphHeight + 20);
			c.fillText("(" + currReqCredits + "/" + value.getTarget() + ")", barX, graphY + graphHeight + 40);
			j++;
		});
		
		c.lineWidth = 4;
		c.fillStyle = "black";
		c.beginPath();
		c.moveTo(graphX, graphY);
		c.lineTo(graphX, graphY + graphHeight + 2);
		c.stroke();
		c.beginPath();
		c.moveTo(graphX, graphY + graphHeight);
		c.lineTo(graphX + graphWidth, graphY + graphHeight);
		c.stroke();
		
		var currCompletion = Math.round((currSum / neededSum) * 100);
		if(currSum == 0){
			currCompletion = 0;
		}
		
		c.font = "32px Arial";
		c.fillText(majors[i].getTitle() + " Requirements: " + currCompletion + "% Completed (" + currSum + "/" + neededSum + ")", graphX - 140, graphY - 20);
		c.font = "20px Arial";
		c.fillText("Fulfilled", graphX - 80, graphY + 20);
		c.fillText("No Progress", graphX - 122, graphY + (graphHeight - 10));
	}
}

function main(){
	updateHTML();
	drawGraphs();
}

main();
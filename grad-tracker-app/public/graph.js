var cnvs = document.getElementById("canvas");
var c = cnvs.getContext("2d");

var graphX = 150;
var graphWidth = 750;

const lang = new Req("Language", 6);
const cult = new Req("Culture", 3);
var jpReqs = new Array(lang, cult);
const japn = new Major("Japanese", jpReqs);

var majors = new Array(japn);

var credits = new Map();
credits.set(lang, 2);
credits.set(cult, 3);

const newAccount = new Account("flastname", "abc123", "FirstName", "LastName", majors, credits);

function updateHTML(){
	var majorsString = "";
	var newMajors = newAccount.getMajors();
	var currCredits = newAccount.getCredits();
	var currCreditsSum = 0;
	var classesAmnt = 0;
	currCredits.forEach(function(value, key){
		currCreditsSum += value;
		classesAmnt++;
	});
	var currNeeded = newAccount.getNeededCredits();
	var neededCreditsSum = 0;
	currNeeded.forEach(function(value, key){
		neededCreditsSum += value;
	});
	var completion = Math.round((currCreditsSum / neededCreditsSum) * 100);
	document.getElementById("completion").innerHTML += completion + "% Completed (" + currCreditsSum + "/" + neededCreditsSum + ")";

	cnvs.setAttribute("height", (classesAmnt * 120) + (newMajors.length * 100));
}

function drawGraphs(){
	var graphY;
	var graphHeight;
	var currNeeded = newAccount.getNeededCredits();
	var currCredits = newAccount.getCredits();
	for(let i = 0; i < majors.length; i++){
		var currMajorNeeded = 0;
		if(majors[i].getReqs() !== "undefined"){
			currMajorNeeded = majors[i].getReqs();
		}
		graphHeight = (currMajorNeeded.length * 120);
		graphY = 80;
		if(i > 0){
			graphY = 80 + ((i * (majors[i-1].getReqs().length)) * 120) + (i * 100);
		}
		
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
			c.fillRect(graphX, graphY + (j * 120), graphWidth, 100);
			c.fillStyle = "#483D8B";
			c.fillRect(graphX, graphY + (j * 120), graphWidth * barFill, 100);
			c.fillStyle = "black";
			c.font = "18px Arial";
			c.fillText(value.getClassName(), graphX - 100, graphY + (j * 120) + 20);
			c.fillText("(" + currReqCredits + "/" + value.getTarget() + ")", graphX - 100, graphY + (j * 120) + 40);
			j++;
		});
		
		c.lineWidth = 4;
		c.fillStyle = "black";
		c.beginPath();
		c.moveTo(graphX - 2, graphY);
		c.lineTo(graphX + graphWidth, graphY);
		c.stroke();
		c.beginPath();
		c.moveTo(graphX, graphY);
		c.lineTo(graphX, graphY + graphHeight);
		c.stroke();
		
		var currCompletion = Math.round((currSum / neededSum) * 100);
		if(currSum == 0){
			currCompletion = 0;
		}
		
		c.font = "32px Arial";
		c.fillText(majors[i].getTitle() + " Requirements: " + currCompletion + "% Completed (" + currSum + "/" + neededSum + ")", graphX - 140, graphY - 40);
		c.font = "20px Arial";
		c.fillText("Fulfilled", graphX + (graphWidth - 70), graphY - 10);
		c.fillText("No Progress", graphX, graphY - 10);
	}
}

function main(){
	updateHTML();
	drawGraphs();
}

main();
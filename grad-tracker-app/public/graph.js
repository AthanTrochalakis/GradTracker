var cnvs = document.getElementById("canvas");
var c = cnvs.getContext("2d");
	
var graphX = 150;
var graphWidth = 750;

if(currMajor.includes("&amp;")){
	currMajor = currMajor.substring(0, currMajor.indexOf("amp;")) + currMajor.substring(currMajor.indexOf("amp;") + 4);
}

var taken = takenString.split("|");
var needed = reqString.split("|");
taken.pop();
needed.pop();
for(let i = 0; i < taken.length; i++){
	var halves = taken[i].split(",");
	if(i > 0){
		halves.shift();
	}
	taken[i] = halves[0] + " " + halves[1];
}
for(let i = 0; i < needed.length; i++){
	var halves = needed[i].split(",");
	if(i > 0){
		halves.shift();
	}
	needed[i] = halves[0] + " " + halves[1];
}

var reqs = [];
for(let i = 0; i < needed.length; i++){
	reqs.push(new Req(needed[i], 1));
}
var majors = [new Major(currMajor, reqs)];

var credits = new Map();
for(let i = 0; i < taken.length; i++){
	credits.set(taken[i], 1);
}

const newAccount = new Account(fName, lName, majors, credits);

function updateHTML(){
	var majorsString = "";
	var newMajors = newAccount.getMajors();
	var currCredits = newAccount.getCredits();
	var currCreditsSum = 0;
	var currMajorNeeded = majors[0].getReqs();
	currMajorNeeded.forEach(function(value, key){
		if(currCredits.has(value.getClassName())){
			currCreditsSum += currCredits.get(value.getClassName());
		}
	});
	var currNeeded = newAccount.getNeededCredits();
	var neededCreditsSum = 0;
	currNeeded.forEach(function(value, key){
		neededCreditsSum += value;
	});
	var completion = Math.round((currCreditsSum / neededCreditsSum) * 100);
	document.getElementById("completion").innerHTML += completion + "% Completed (" + currCreditsSum + "/" + neededCreditsSum + ")";

	cnvs.setAttribute("height", (reqs.length * 120) + (newMajors.length * 100));
}

function drawGraphs(){
	var graphY;
	var graphHeight;
	var currNeeded = newAccount.getNeededCredits();
	var currCredits = newAccount.getCredits();
	for(let i = 0; i < majors.length; i++){
		var currMajorNeeded = majors[i].getReqs();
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
			if(typeof currCredits.get(value.getClassName()) !== "undefined"){
				currReqCredits = currCredits.get(value.getClassName())
				barFill = currCredits.get(value.getClassName()) / value.getTarget();
				currSum += currCredits.get(value.getClassName());
			}
			neededSum += value.getTarget();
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
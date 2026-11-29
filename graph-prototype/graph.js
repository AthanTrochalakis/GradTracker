var cnvs = document.getElementById("canvas");
var c = cnvs.getContext("2d");

var fps = 20;

c.font = "32px Courier";
c.lineWidth = 4;

var graphX = 170;
var graphY = 140;
var graphWidth = 1000;
var graphHeight = 350;

const account = {
	firstName: "FirstName",
	lastName: "LastName",
	majors: ["FirstMajor", "SecondMajor"],
	reqs: [["100 Conn", 1, 1], ["CCS", 1, 1], ["EXPL", 0, 1], ["KNOW", 1, 2], 
	["200-400 Conn", 1, 2], ["Language", 1, 2]], //[1] = credits acquired, [2] = total credits needed
	
	getName: function(){
		return this.firstName + " " + this.lastName;
	},
	
	getMajors: function(){
		return this.majors;
	},
	
	getReqs: function(){
		return this.reqs;
	}
};

function refresh(){
	c.fillStyle = "#dddddd";
	c.fillRect(0, 0, cnvs.width, cnvs.height);
}

function drawUserInfo(){
	c.fillStyle = "black";
	c.font = "32px Courier";
	c.fillText("Welcome, " + account.getName(), 20, 40);
	var majorsString = "";
	var newMajors = account.getMajors();
	for(let i = 0; i < newMajors.length; i++){
		majorsString += newMajors[i];
		if(i < newMajors.length - 1){
			majorsString += ", ";
		}
	}
	c.fillText("Your Majors: " + majorsString, 20, 72);
	
	var currReqs = account.getReqs();
	var currCredits = 0;
	for(let i = 0; i < currReqs.length; i++){
		currCredits += currReqs[i][1];
	}
	var completion = Math.round((currCredits / currReqs.length) * 100);
	c.fillText("Core Requirements: " + completion + "% Completed", 20, graphY - 20);
}

function drawGraphBase(){
	c.beginPath();
	c.moveTo(graphX, graphY);
	c.lineTo(graphX, graphY + graphHeight + 2);
	c.stroke();
	c.beginPath();
	c.moveTo(graphX, graphY + graphHeight);
	c.lineTo(graphX + graphWidth, graphY + graphHeight);
	c.stroke();
	
	c.fillStyle = "black";
	c.font = "20px Courier";
	c.fillText("Fulfilled", graphX - 120, graphY + 20);
	c.fillText("No Progress", graphX - 140, graphY + (graphHeight - 10));
}

function populateGraph(){
	var currReqs = account.getReqs();
	for(let i = 0; i < currReqs.length; i++){
		var barX = graphX + (i * 140) + 20;
		var barFill = currReqs[i][1] / currReqs[i][2];
		c.fillStyle = "#bbbbbb";
		c.fillRect(barX, graphY, 120, graphHeight);
		c.fillStyle = "#483D8B";
		c.fillRect(barX, graphY + (graphHeight - (graphHeight * barFill)), 120, (graphHeight * barFill));
		c.fillStyle = "black";
		c.font = "18px Courier";
		c.fillText(currReqs[i][0], barX, graphY + graphHeight + 20);
	}
}

function main(){
	refresh();
	drawUserInfo();
	populateGraph();
	drawGraphBase();
}

setInterval(main, 1000/fps);
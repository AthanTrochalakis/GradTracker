class Account{
	constructor(newUsername, newPass, newFirstName, newLastName, newMajors, newCredits){
		this.username = newUsername;
		this.pass = newPass;
		this.firstName = newFirstName;
		this.lastName = newLastName;
		this.majors = newMajors;
		
		//reqs: [["100 Conn", 1, 1], ["CCS", 1, 1], ["EXPL", 0, 1], ["KNOW", 1, 2], 
		//["200-400 Conn", 1, 2], ["Language", 1, 2]], //[1] = credits acquired, [2] = total credits needed
		const conn100 = new Req("Conn 100", 1);
		const ccs = new Req("CCS", 1);
		const expl = new Req("EXPL", 1);
		const know = new Req("KNOW", 2);
		const conn200 = new Req("Conn 200-400", 2);
		const lang = new Req("Language", 2);
		var coreReqs = new Array(conn100, ccs, expl, know, conn200, lang);
		const core = new Major("Core", coreReqs);
		this.majors.unshift(core);
		
		this.credits = newCredits;
		var needed = new Map();
		for(let i = 0; i < this.majors.length; i++){
			var currReqs = this.majors[i].getReqs();
			for(let j = 0; j < currReqs.length; j++){
				needed.set(currReqs[j], currReqs[j].getTarget());
			}
		}
		this.neededCredits = needed;
	}
	
	getUsername(){
		return this.username;
	}
	
	getPass(){
		return this.pass;
	}
	
	getName(){
		return this.firstName + " " + this.lastName;
	}
	
	getMajors(){
		return this.majors;
	}
	
	getCredits(){
		return this.credits;
	}
	
	getNeededCredits(){
		return this.neededCredits;
	}
}
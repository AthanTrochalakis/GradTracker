class Account{
	constructor(newFirstName, newLastName, newMajors, newCredits){
		this.firstName = newFirstName;
		this.lastName = newLastName;
		this.majors = newMajors;
		
		var parsedCredits = new Map();
		var needed = new Map();
		for(let i = 0; i < this.majors.length; i++){
			if(this.majors[i].getTitle() == "Japanese Language & Culture"){
				newCredits.forEach(function(value, key){
					if(key.substring(0, key.indexOf(" ")) == "JAPN"){
						if(parsedCredits.has("Language")){
							parsedCredits.set("Language", parsedCredits.get("Language") + 1);
						} else{
							parsedCredits.set("Language", 1);
						}
					} else{
						if(parsedCredits.has("Culture")){
							parsedCredits.set("Culture", parsedCredits.get("Culture") + 1);
						} else{
							parsedCredits.set("Culture", 1);
						}
					}
				});
				this.credits = parsedCredits;
			} else{
				this.credits = newCredits;
			}
			var currReqs = this.majors[i].getReqs();
			for(let j = 0; j < currReqs.length; j++){
				needed.set(currReqs[j], currReqs[j].getTarget());
			}
		}
		this.neededCredits = needed;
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
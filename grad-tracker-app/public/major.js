class Major{
	constructor(newTitle, newReqs){
		this.title = newTitle;
		this.reqs;
		if(newTitle == "Japanese Language & Culture"){
			this.reqs = [];
			this.reqs.push(new Req("Language", 6));
			this.reqs.push(new Req("Culture", 3));
		} else{
			this.reqs = newReqs;
		}
	}
	
	getTitle(){
		return this.title;
	}
	
	getReqs(){
		return this.reqs;
	}
}
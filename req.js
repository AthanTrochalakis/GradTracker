class Req{
	constructor(newClassName, newTarget){
		this.className = newClassName;
		this.target = newTarget; //how many units needed
	}
	
	getClassName(){
		return this.className;
	}
	
	getTarget(){
		return this.target;
	}
}
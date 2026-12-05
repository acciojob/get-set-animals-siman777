//complete this code
class Animal {}

class Dog extends Animal {
	constructor(species){
		this.species=species;
	}

	get species(){
		return this.species;
	}

	function makesound(){
		console.log(`The ${this.species} make a sound`);
	}
}


class Cat extends Animal {
	constructor(species){
		super(species);
	}

	function purr(){
		console.log("purr");
	}
}

class Dog extends Animal {
	constructor(species){
		super(species);
	}

	function bark(){
		console.log("woof");
	}
}

// Do not change the code below this line
window.Animal = Animal;
window.Dog = Dog;
window.Cat = Cat;

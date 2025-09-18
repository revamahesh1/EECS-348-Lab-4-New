function checkPassword() {
	var Input = document.getElementById("input").value;
	var Check = document.getElementById("input2").value;
	

	if (Input.length < 8 || Check.length < 8) {
		alert("Password must be 8 characters long.");
		return;
	} 
	 if (Input !== Check) {
		alert("Passwords do not match!");
		return;
	} 
	
	alert("Passwords match.");
}


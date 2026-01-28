function calculateBirthday() {
  let dobValue = document.getElementById("dob").value;

  if (dobValue === "") {
    document.getElementById("output").innerHTML =
      "Please date of birth enter karein";
    return;
  }

  let dobParts = dobValue.split("-");
  let dob = new Date(
    dobParts[0],
    dobParts[1] - 1,
    dobParts[2]
  );

  let now = new Date();

  // Future DOB check
  if (dob > now) {
    document.getElementById("output").innerHTML =
      "Future date of birth allowed nahi hai";
    return;
  }

  // Next Birthday
  let nextBirthday = new Date(
    now.getFullYear(),
    dob.getMonth(),
    dob.getDate()
  );

  if (nextBirthday < now) {
    nextBirthday.setFullYear(now.getFullYear() + 1);
  }

  // Time Difference
  let diffMs = nextBirthday - now;

  let seconds = Math.floor(diffMs / 1000);
  let minutes = Math.floor(seconds / 60);
  let hours = Math.floor(minutes / 60);
  let days = Math.floor(hours / 24);

  hours %= 24;
  minutes %= 60;
  seconds %= 60;

  // Age Calculation
  let age = now.getFullYear() - dob.getFullYear();
  if (
    now.getMonth() < dob.getMonth() ||
    (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate())
  ) {
    age--;
  }

  document.getElementById("output").innerHTML = `
    <b>Next Birthday:</b> ${nextBirthday.toDateString()} <br><br>
    <b>Time Remaining:</b><br>
    ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds <br><br>
    <b>Current Age:</b> ${age} years <br>
    <b>Age on Next Birthday:</b> ${age + 1} years
  `;
}

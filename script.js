document.getElementById("payrollForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Collect input values
  const idNumber = document.getElementById("idNumber").value;
  const lastName = document.getElementById("lastName").value;
  const firstName = document.getElementById("firstName").value;
  const middleName = document.getElementById("middleName").value;
  const position = document.getElementById("position").value;
  const rate = parseFloat(document.getElementById("rate").value);
  const days = parseFloat(document.getElementById("days").value);

  // Computation
  const grossPay = rate * days;
  const sss = grossPay * 0.05;
  const pagibig = grossPay * 0.03;
  const philhealth = grossPay * 0.02;
  const tax = grossPay * 0.05;
  const totalDeduction = sss + pagibig + philhealth + tax;
  const netPay = grossPay - totalDeduction;

  // Save data to localStorage (to send to display.html)
  const data = {
    idNumber, lastName, firstName, middleName, position,
    rate, days, grossPay, sss, pagibig, philhealth, tax, totalDeduction, netPay
  };
  localStorage.setItem("payrollData", JSON.stringify(data));

  // Redirect
  window.location.href = "display.html";
});
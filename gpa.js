//alert("GPA Calculator")
const rows = document.getElementById("rows");
const add = document.getElementById("add");
const calc = document.getElementById("calc");
const msg = document.getElementById("msg");
const totalcrSpan = document.getElementById("totalCrSpan");
const gpa = document.getElementById("gpa");


add.addEventListener("click",function(){
   

  const nowNum= rows.children.length;
const addrow = nowNum + 1;

const theNewRow = document.createElement("tr");

const newRowContent = `
    <td>${addrow}</td>
    <td>   <input type="text" class="name" placeholder="Course name" ></td>
    <td>   <input type="number" class="crhr" min="0" placeholder="Cr.Hr"  step="any"></td>
    <td>   <select class="grade">
        <option value="" disabled selected>GRADES</option>
        <option value="4.0">A+/A</option>
        <option value="3.75">A-</option>
        <option value="3.5">B+</option>
        <option value="3.0">B</option>
        <option value="2.75">B-</option>
        <option value="2.5">C+</option>
        <option value="2.0">C</option>
        <option value="1.75">C-</option>
        <option value="1.5">D+</option>
        <option value="1.0">D</option>
        <option value="0.75">D-</option>
        <option value="0">F</option>
    </select></td>
`
theNewRow.innerHTML = newRowContent;
rows.appendChild(theNewRow);

});

calc.addEventListener("click", function() {
 msg.textContent = "";   

    const crhrInputs = document.querySelectorAll(".crhr");
    const gradedropdowm = document.querySelectorAll(".grade");

    let totalCr = 0;
    let totalGradePoints = 0;
    for (let i = 0; i < crhrInputs.length; i++) {
         if (gradedropdowm[i].value === "") {
      continue;
    }
        const thecrhr = Number(crhrInputs[i].value);
        const thegrades = Number(gradedropdowm[i].value);
         if (thecrhr <= 0) {
      continue;}
        totalCr+= thecrhr;
        totalGradePoints+= thegrades*thecrhr;
    }
        console.log(totalCr,totalGradePoints);
         if (totalCr === 0) {
    msg.textContent = "Please enter at least one course";
    totalcrSpan.textContent = 0;
    gpa.textContent = "-";
    return;
  }
const endGpa = totalGradePoints/totalCr;
console.log(endGpa);

  totalcrSpan.textContent = totalCr;
  gpa.textContent = endGpa.toFixed(2);
    console.log(totalcrSpan.textContent);

})


let form = document.getElementById("gpaForm");
let tableBody = document.querySelector("#subjectsTable tbody");
let finalGpaDiv = document.getElementById("finalGpa");

let totalPoints = 0;
let totalHours = 0;

function getGPA(grade) {
  if (grade >= 95) return 4.0;
  if (grade >= 90) return 3.7;
  if (grade >= 85) return 3.3;
  if (grade >= 80) return 3.0;
  if (grade >= 75) return 2.8;
  if (grade >= 70) return 2.6;
  if (grade >= 65) return 2.3;
  if (grade >= 60) return 2.0;
  if (grade >= 55) return 1.7;
  if (grade >= 50) return 1.4;
  return 0;
}

form.onsubmit = function (e) {
  e.preventDefault();

  let subject = form.subject.value;
  let grade = Number(form.grade.value);
  let type = form.type.value;

  let hours = type === "scientific" ? 3 : 2;
  let gpa = getGPA(grade);

  // أضف للساعات والنقاط
  totalPoints += gpa * hours;
  totalHours += hours;

  // أضف الصف للجدول
  let row = `
        <tr>
          <td>${subject}</td>
          <td>${grade}</td>
          <td>${gpa}</td>
          <td>${hours}</td>
        </tr>
      `;
  tableBody.innerHTML += row;

  // احسب المعدل النهائي
  let finalGpa = (totalPoints / totalHours).toFixed(2);
  finalGpaDiv.textContent = "Your GPA Is : " + finalGpa;

  // Reset form
  form.reset();
};

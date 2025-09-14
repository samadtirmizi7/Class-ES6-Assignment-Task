const studentsData = {
    std1_Data : {
        name : "Ahmed",
        roll : "1",
        class : "10th",
        marks : {
            math : 90,
            english : 85,
            urdu : 88,
        }
    },
    std2_Data : {
        name : "Muzammil",
        roll : "2",
        class : "9th",
        marks : {
            math : 90,
            english : 85,
            urdu : 88,
        }
    },
    std3_Data : {
        name : "Bilal",
        roll : "3",
        class : "8th",
        marks : {
            math : 90,
            english : 85,
            urdu : 88,
        }
    },
    std4_Data : {
        name : "Usman",
        roll : "4",
        class : "7th",
        marks : {
            math : 90,
            english : 85,
            urdu : 88,
        }
    },
    std5_Data : {
        name : "Basit",
        roll : "5",
        class : "6th",
        marks : {
            math : 90,
            english : 85,
            urdu : 88,
        }
    }
};

const stdName = document.getElementById('name');
const stdRollNo = document.getElementById('rollno');
const stdClass = document.getElementById('class');

const showName = document.getElementById('showname');
const showRoll = document.getElementById('showroll');
const showClass = document.getElementById('showclass');
const showMarks = document.getElementById('showmarks');
const showPercentage = document.getElementById('showpercentage');
const showGrade = document.getElementById('showgrade');

function showResult() {
    let found = false;

    for (let key in studentsData) {
        let student = studentsData[key];

        if (
            stdName.value.trim().toLowerCase() === student.name.toLowerCase() &&
            stdRollNo.value.trim() === student.roll &&
            stdClass.value.trim().toLowerCase() === student.class.toLowerCase()
        ) {
            found = true;

            // Total marks
            let total = student.marks.math + student.marks.english + student.marks.urdu;
            let percentage = (total / 300) * 100;
            let grade = "";

            if (percentage >= 80) grade = "A+";
            else if (percentage >= 70) grade = "A";
            else if (percentage >= 60) grade = "B";
            else if (percentage >= 50) grade = "C";
            else grade = "Fail";

            // Show Data
            showName.innerHTML = `Name: ${student.name}`;
            showRoll.innerHTML = `Roll No: ${student.roll}`;
            showClass.innerHTML = `Class: ${student.class}`;
            showMarks.innerHTML = `Marks: Math=${student.marks.math}, Eng=${student.marks.english}, Urdu=${student.marks.urdu} (Total: ${total})`;
            showPercentage.innerHTML = `Percentage: ${percentage.toFixed(2)}%`;
            showGrade.innerHTML = `Grade: ${grade}`;
        }
    }

    if (!found) {
        showName.innerHTML = "❌ Student Not Found!";
        showRoll.innerHTML = "";
        showClass.innerHTML = "";
        showMarks.innerHTML = "";
        showPercentage.innerHTML = "";
        showGrade.innerHTML = "";
    }
}

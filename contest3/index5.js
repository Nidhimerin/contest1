const fs = require("fs");
fs.readFile("students.json", "utf8", (err, studentData) => {
    if (err) {
        console.log(err);
        return;
    }
    const students = JSON.parse(studentData);
    fs.readFile("marks.json", "utf8", (err, marksData) => {
        if (err) {
            console.log(err);
            return;
        }
        const marks = JSON.parse(marksData);
        let report = "";
        students.forEach(student => {
            const mark = marks.find(m => m.id == student.id);

            report += `${student.name} - ${mark.marks}\n`;
        });
        fs.writeFile("report.txt", report.trim(), (err) => {
            if(err){
                console.log(err);
                return;
            }
            console.log("Report generated successfully");
        });
    });
}); 

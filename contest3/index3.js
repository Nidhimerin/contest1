const fs = require("fs");

fs.readFile("events.txt", "utf8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }

    const events = data.trim().split("\n");

    const count = {};

    events.forEach(event => {
        count[event] = (count[event] || 0) + 1;
    });


    let summary = "";

    for (let event in count) {
        summary += `${event}: ${count[event]}\n`;
    }

    fs.writeFile("analytics.txt", summary.trim(), (err) => {
        if (err) {
            console.log(err);
            return;
        }

        console.log("Analytics file created successfully");
    });
}); 

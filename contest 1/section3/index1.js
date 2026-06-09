const fs=require("fs");

fs.readFile("users.json", "utf8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }

    let users = JSON.parse(data);
    console.log(users);
    let emails = "";

    fs.writeFile("emails.txt", emails, (err) => {
        if (err) {
            console.log(err);
            return;
        }

        console.log("Emails saved successfully");
    });
});


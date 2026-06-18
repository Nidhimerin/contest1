const fs = require("fs");

fs.readFile("message.txt", "utf8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }

    const upperCaseText = data.toUpperCase();

    fs.writeFile("uppercase.txt", upperCaseText, (err) => {
        if (err) {
            console.log(err);
            return;
        }

        fs.readFile("uppercase.txt", "utf8", (err, content) => {
            if (err) {
                console.log(err);
                return;
            }

            const wordCount = content.trim().split(/\s+/).length;

            fs.writeFile(
                "summary.txt",
                `Total words: ${wordCount}`,
                (err) => {
                    if (err) {
                        console.log(err);
                        return;
                    }

                    console.log("Files processed successfully");
                }
            );
        });
    });
}); 


// Name: MARIGMEN, MARIPHIL A.
// Section: IV-BSIT-C
// Activity: N3

const fs = require("fs");
const path = require("path");

const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv[4];

const filesFolder = path.join(__dirname, "files");

if (!fs.existsSync(filesFolder)) {
    fs.mkdirSync(filesFolder);
}

const filePath = path.join(filesFolder, fileName || "");

try {

    switch (command) {

        case "create":
            fs.writeFileSync(filePath, content);
            console.log("File created successfully.");
            break;

        case "read":
            if (fs.existsSync(filePath)) {
                console.log(fs.readFileSync(filePath, "utf8"));
            } else {
                console.log("File not found.");
            }
            break;

        case "update":
            if (fs.existsSync(filePath)) {
                fs.appendFileSync(filePath, "\n" + content);
                console.log("File updated successfully.");
            } else {
                console.log("File not found.");
            }
            break;

        case "delete":
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
                console.log("File deleted successfully.");
            } else {
                console.log("File not found.");
            }
            break;

        case "list":

            const files = fs.readdirSync(filesFolder);

            if (files.length === 0) {
                console.log("No files found.");
            } else {

                files.forEach(file => {

                    const fullPath = path.join(filesFolder, file);

                    console.log("\n====================");
                    console.log("Full Path:", fullPath);
                    console.log("File Name:", path.basename(file));
                    console.log("Extension:", path.extname(file));

                    const data = fs.readFileSync(fullPath, "utf8");

                    console.log("Contents:");
                    console.log(data);
                });
            }

            break;

        default:
            console.log("Invalid command.");
    }

} catch (error) {
    console.log("Error:", error.message);
}
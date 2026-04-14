function checkAccess() {
    try {
        let isPaid = document.getElementById("isPaid").value;
        let plan = document.getElementById("plan").value;
        let result = document.getElementById("result");

        if (isPaid === "" || plan === "") {
            throw "Please complete all fields";
        }

        isPaid = (isPaid === "true");

        let accessLevel = "";

        if (!isPaid) {
            accessLevel = "blocked";
        } else {
            if (plan === "premium") {
                accessLevel = "full";
            } else if (plan === "basic") {
                accessLevel = "limited";
            } else {
                throw "Invalid plan";
            }
        }

        result.innerText = "Access Level: " + accessLevel;

    } catch (error) {
        document.getElementById("result").innerText = error;
    }
}
function verificaMail(mail) {

    if (mail === null) {
        return false;
    }

    if (typeof mail !== "string") {
        return false;
    }

    if (mail === "") {
        return false;
    }

    return mail.includes("@");
}

module.exports = { verificaMail };
const permissions = {
    reporter: ["report-issue", 'edit-own-issue', 'delete-own-issue', "view-own-issues"],

    maintainer: ["report-issue", "edit-any-issues", "delete-any-issues", "view-all-issues", "change-status", "change-severity"],

    admin: ["*"]
}

module.exports = permissions;
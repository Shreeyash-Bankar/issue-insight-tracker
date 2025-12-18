const express = require("express");
const router = express.Router();
const checkPermission = require("../middleware/permissionMiddleware")
const authMiddleware = require("../middleware/authmiddleware")
const { getAllIssues, createIssue, deleteIssue, changeSeverity, changeStatus, editIssue, getIssues } = require("../controlers/issueController")

router.get("/individualIssues", authMiddleware, checkPermission("view-own-issues"), getIssues)

router.get("/issues", authMiddleware, checkPermission("view-all-issues"), getAllIssues);

router.post("/issue", authMiddleware, checkPermission("report-issue"), createIssue);

// router.get("/issue/:id", checkPermission("report-issue"), getIssueById);

router.delete("/issue/:id", authMiddleware, checkPermission("delete-issue"), deleteIssue);

router.patch("/issue/:id/status", authMiddleware, checkPermission("change-status"), changeStatus);

router.put("/issue/:id", authMiddleware, checkPermission("edit-any-issue"), editIssue);

router.patch("/issue/:id/severity", authMiddleware, checkPermission("change-severity"), changeSeverity);


module.exports = router;
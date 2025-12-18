const User = require("../models/User");
const Issue = require("../models/Issue");
const { getIO } = require("../socket")

const getIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ createdBy: req.user.id })

    return res.status(200).json({ message: "fetched the issues", issues: issues })
  } catch (error) {
    res.status(500).json({ error: "internal server error" })
  }
}

const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find().populate("createdBy", "name email");

    if (!issues) {
      res.status(200).json({ message: "No issues Found" });
    }

    res.status(200).json({ issues: issues });
  } catch (error) {
    res.status(500).json({ error: "internal server error" });
  }
};

const createIssue = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Incorrect input " });
    }

    const issue = new Issue({
      title: title,
      description: description,
      createdBy: req.user.id,
    });

    await issue.save();


    getIO().emit("issue-updated")

    res
      .status(201)
      .json({ message: "issue created successfully", issue: issue });
  } catch (error) {
    res.status(500).json({ error: "internal server error" });
  }
};

const deleteIssue = async (req, res) => {
  try {
    const role = req.user.role;
    const issueId = req.params.id;

    if (role !== "reporter" && role !== "manager") {
      return res.status(400).json({ error: `Access not provided to : ${role}` })
    }

    const deleteIssue = await Issue.findByIdAndDelete(issueId);

    if (!deleteIssue) {
      return res.status(400).json({ message: "Issue not found" });
    }

    io.emit("issue-deleted")

    res.status(200).json({ message: "Issue deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: "internal server error" });
  }
};

const editIssue = async (req, res) => {
  try {
    const { title, description, status, severity } = req.body;

    const issue = new Issue({
      title: title,
      description: description,
      status: status,
      severity: severity,

    });

    await issue.save();

    io.emit("issue-updated")

    res.status(200).json({ message: "Updated Issue successfully", issue: issue });

  } catch (error) {
    res.status(500).json({ error: "internal server error" })
  }

};

const changeStatus = async (req, res) => {
  try {
    const issueId = req.params.id;

    const { status } = req.body

    let issue = await Issue.findById(issueId)

    if (!issue) {
      return res.status(400).json({ error: "Unable to change status, issue not found" })
    }

    issue.status = status

    await issue.save();

    // io.emit("status-changed")

    res.status(200).json({ message: "status Updated Successfully", issue: issue })

  } catch (error) {
    res.status(500).json({ error: "internal server error" })
  }
}

const changeSeverity = async (req, res) => {
  try {
    const issueId = req.params.id;

    const { severity } = req.body;

    let issue = await Issue.findById(issueId);

    if (!issue) {
      return res.status(400).json({ error: "Unable to change severity, issue not found" })
    }

    issue.severity = severity;

    await issue.save();

    // io.emit("severity-changed")

    res.status(200).json({ message: "severity updated status", issue: issue })
  } catch (error) {
    res.status(500).json({ error: "internal server error" })
  }
}

module.exports = { getIssues, getAllIssues, createIssue, deleteIssue, editIssue, changeSeverity, changeStatus }

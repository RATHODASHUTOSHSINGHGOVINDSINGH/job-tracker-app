const Job = require("../models/Job")

 exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({
  ...req.body,
  appliedDate: req.body.appliedDate
    ? new Date(req.body.appliedDate)
    : null,
    followUp:req.body.followUp?new Date(req.body.followUp)
    : null
});
    res.status(201).json(job);
  } catch (err) {
    console.error(err);  
    res.status(500).json({ error: err.message });
  }
};

// READ ALL
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
    res.json(jobs)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// READ ONE
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
    if (!job) return res.status(404).json({ message: "Not found" })
    res.json(job)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// UPDATE
exports.updateJob = async (req, res) => {
  try {
     
 

const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
     res.json(job)
} catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// DELETE
exports.deleteJob = async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id)
    res.json({ message: "Job deleted" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
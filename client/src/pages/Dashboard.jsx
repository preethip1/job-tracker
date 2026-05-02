import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import { useEffect, useState } from "react";
import axios from "axios";

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 3,
    background: "#f8fafc",
    "& fieldset": {
      borderColor: "#e2e8f0",
    },
    "&:hover fieldset": {
      borderColor: "#cbd5f5",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#4f46e5",
    },
  },
};

const COLORS = ["#4f46e5", "#0891b2", "#16a34a", "#dc2626"];

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);

  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "applied",
  });

  /* ---------- FETCH ---------- */

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:4000/jobs", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  /* ---------- FORM ---------- */

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      if (editingJob) {
        await axios.put(`http://localhost:4000/jobs/${editingJob.id}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post("http://localhost:4000/jobs", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      setOpen(false);
      setEditingJob(null);
      setForm({ company: "", role: "", status: "applied" });
      fetchJobs();
    } catch (err) {
      console.error(err);
    }
  };

  /* ---------- DELETE ---------- */

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job?")) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:4000/jobs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchJobs();
    } catch (err) {
      console.error(err);
    }
  };

  /* ---------- DATA ---------- */

  const statusData = [
    {
      name: "Applied",
      value: jobs.filter((j) => j.status === "applied").length,
    },
    {
      name: "Interview",
      value: jobs.filter((j) => j.status === "interview").length,
    },
    { name: "Offer", value: jobs.filter((j) => j.status === "offer").length },
    {
      name: "Rejected",
      value: jobs.filter((j) => j.status === "rejected").length,
    },
  ];

  const dateMap = {};

  jobs.forEach((job) => {
    const date = job.applied_date || "No Date";
    dateMap[date] = (dateMap[date] || 0) + 1;
  });

  const lineData = Object.keys(dateMap).map((date) => ({
    date,
    count: dateMap[date],
  }));

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* SIDEBAR */}
      <Box
        sx={{
          width: 220,
          background: "linear-gradient(180deg, #4f46e5, #9333ea)",
          color: "white",
          p: 3,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography sx={{ fontWeight: 600 }}>Job Tracker</Typography>

        <Box sx={{ mt: 5 }}>
          <Typography sx={{ opacity: 0.9, mb: 2 }}>Dashboard</Typography>
          <Typography sx={{ opacity: 0.7 }}>Applications</Typography>
        </Box>

        <Typography
          sx={{ mt: "auto", cursor: "pointer", opacity: 0.7 }}
          onClick={() => {
            localStorage.removeItem("token");
            window.location.reload();
          }}
        >
          Logout
        </Typography>
      </Box>

      {/* MAIN */}
      <Box
        sx={{
          flex: 1,
          p: 6,
          background: "linear-gradient(to bottom, #f8fafc, #eef2ff)",
          overflow: "auto",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            mb: 5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography sx={{ fontSize: 24, fontWeight: 600 }}>
              Dashboard
            </Typography>
            <Typography sx={{ color: "#64748b" }}>
              Track your job applications
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              onClick={() => setOpen(true)}
              sx={{
                px: 3,
                py: 1.2,
                borderRadius: 3,
                fontWeight: 600,
                textTransform: "none",
                background: "linear-gradient(135deg, #4f46e5, #9333ea)",
                color: "white",
                boxShadow: "0 10px 25px rgba(79,70,229,0.3)",
                transition: "all 0.25s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 15px 35px rgba(79,70,229,0.4)",
                  background: "linear-gradient(135deg, #4338ca, #7e22ce)",
                },
              }}
            >
              + Add Job
            </Button>

            <Avatar sx={{ bgcolor: "#4f46e5" }}>P</Avatar>
          </Box>
        </Box>

        {/* STATS */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {[
            { label: "Applied", value: statusData[0].value, color: "#4f46e5" },
            {
              label: "Interviews",
              value: statusData[1].value,
              color: "#0891b2",
            },
            { label: "Offers", value: statusData[2].value, color: "#16a34a" },
            { label: "Rejected", value: statusData[3].value, color: "#dc2626" },
          ].map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatCard {...item} />
            </Grid>
          ))}
        </Grid>

        {/* CHARTS */}
        {jobs.length === 0 ? (
          <Paper sx={{ p: 5, textAlign: "center", borderRadius: 3 }}>
            <Typography>
              No data yet. Add some jobs to see analytics 🚀
            </Typography>
          </Paper>
        ) : (
          <Grid
            container
            spacing={3}
            sx={{
              mb: 5,
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Grid item xs={12} md={6} sx={{ width: "48%" }}>
              <Paper sx={chartCard}>
                <Typography sx={{ fontWeight: 600, mb: 2 }}>
                  Application Status
                </Typography>

                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={statusData} dataKey="value">
                      {statusData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6} sx={{ width: "48%" }}>
              <Paper sx={chartCard}>
                <Typography sx={{ fontWeight: 600, mb: 2 }}>
                  Applications Over Time
                </Typography>

                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={lineData}>
                    <defs>
                      <linearGradient
                        id="lineGradient"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="#4f46e5" />
                        <stop offset="100%" stopColor="#9333ea" />
                      </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="count"
                      stroke="url(#lineGradient)"
                      strokeWidth={4}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
          </Grid>
        )}

        {/* JOB LIST */}
        <Typography sx={{ fontWeight: 600, mb: 2 }}>
          Your Applications
        </Typography>

        {jobs.map((job) => (
          <Paper key={job.id} sx={jobCard}>
            <Box>
              <Typography sx={{ fontWeight: 600 }}>{job.company}</Typography>
              <Typography sx={{ color: "#64748b" }}>{job.role}</Typography>
            </Box>

            <Box sx={{ display: "flex", gap: 1 }}>
              <Chip label={job.status} />

              <Button
                size="small"
                onClick={() => {
                  setEditingJob(job);
                  setForm(job);
                  setOpen(true);
                }}
              >
                Edit
              </Button>

              <Button
                size="small"
                color="error"
                onClick={() => handleDelete(job.id)}
              >
                Delete
              </Button>
            </Box>
          </Paper>
        ))}

        {/* MODAL */}
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          maxWidth={false}
          fullWidth={false}
          PaperProps={{
            sx: {
              width: "100%",
              maxWidth: 500,
              minWidth: 500,
              borderRadius: 4,
              p: 1,
              background: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
            },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: 700,
              fontSize: 20,
              pb: 1,
              width: "500px",
            }}
          >
            {editingJob ? "Edit Job" : "Add New Job"}
          </DialogTitle>

          <DialogContent
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
              mt: 1,
            }}
          >
            <TextField
              label="Company"
              name="company"
              value={form.company}
              onChange={handleChange}
              fullWidth
              sx={inputStyle}
            />

            <TextField
              label="Role"
              name="role"
              value={form.role}
              onChange={handleChange}
              fullWidth
              sx={inputStyle}
            />

            <TextField
              select
              label="Status"
              name="status"
              value={form.status}
              onChange={handleChange}
              fullWidth
              sx={inputStyle}
            >
              <MenuItem value="applied">Applied</MenuItem>
              <MenuItem value="interview">Interview</MenuItem>
              <MenuItem value="offer">Offer</MenuItem>
              <MenuItem value="rejected">Rejected</MenuItem>
            </TextField>
          </DialogContent>

          <DialogActions
            sx={{
              px: 3,
              pb: 2,
              justifyContent: "space-between",
            }}
          >
            <Button
              onClick={() => setOpen(false)}
              sx={{
                textTransform: "none",
                color: "#64748b",
              }}
            >
              Cancel
            </Button>

            <Button
              onClick={handleSave}
              sx={{
                px: 3,
                py: 1,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: "none",
                background: "linear-gradient(135deg, #4f46e5, #9333ea)",
                color: "white",
                boxShadow: "0 8px 20px rgba(79,70,229,0.3)",
                "&:hover": {
                  background: "linear-gradient(135deg, #4338ca, #7e22ce)",
                },
              }}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

/* ---------- STAT CARD ---------- */

const StatCard = ({ label, value, color }) => (
  <Paper
    sx={{
      height: 130,
      p: 3,
      width: 200,
      borderRadius: 3,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      background: "#ffffff",
      borderLeft: `6px solid ${color}`,
      boxShadow: "0 8px 25px rgba(0,0,0,0.04)",
      transition: "0.25s",
      "&:hover": {
        transform: "translateY(-3px)",
        boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
      },
    }}
  >
    <Typography sx={{ fontSize: 14, color: "#64748b" }}>{label}</Typography>

    <Typography sx={{ fontSize: 34, fontWeight: 700 }}>{value}</Typography>
  </Paper>
);

/* ---------- STYLES ---------- */

const chartCard = {
  p: 3,
  borderRadius: 3,
  background: "white",
  boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
};

const jobCard = {
  p: 2.5,
  mb: 2,
  borderRadius: 3,
  background: "white",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

export default Dashboard;

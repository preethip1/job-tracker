import { TextField, Button, Box } from '@mui/material';
import { useState } from 'react';
import axios from '../api/axios';

export default function JobForm({ refresh }) {
  const [job, setJob] = useState({ company: '', role: '' });

  const handleSubmit = async () => {
    await axios.post('/jobs', job);
    setJob({ company: '', role: '' });
    refresh();
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
      <TextField
        label="Company"
        value={job.company}
        onChange={(e) => setJob({ ...job, company: e.target.value })}
      />
      <TextField
        label="Role"
        value={job.role}
        onChange={(e) => setJob({ ...job, role: e.target.value })}
      />
      <Button variant="contained" onClick={handleSubmit}>
        Add
      </Button>
    </Box>
  );
}
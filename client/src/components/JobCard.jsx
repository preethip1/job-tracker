import { Card, CardContent, Typography, Button } from '@mui/material';
import axios from '../api/axios';

export default function JobCard({ job, refresh }) {
  const deleteJob = async () => {
    await axios.delete(`/jobs/${job.id}`);
    refresh();
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{job.company}</Typography>
        <Typography>{job.role}</Typography>
        <Typography>Status: {job.status}</Typography>

        <Button color="error" onClick={deleteJob}>
          Delete
        </Button>
      </CardContent>
    </Card>
  );
}
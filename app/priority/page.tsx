"use client";

import Link from "next/link";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
} from "@mui/material";

export default function PriorityNotifications() {
  const priorityNotifications = [
    {
      id: 1,
      title: "Microsoft Placement Drive",
      type: "Placement",
      priority: 100,
    },
    {
      id: 2,
      title: "Amazon Hiring Challenge",
      type: "Placement",
      priority: 95,
    },
    {
      id: 3,
      title: "Semester Result Published",
      type: "Result",
      priority: 90,
    },
  ];

  return (
    <Box
      sx={{
        p: 4,
        bgcolor: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <Typography variant="h4" fontWeight={700} mb={3}>
        Priority Notifications
      </Typography>

      <Button
        component={Link}
        href="/"
        variant="contained"
        sx={{ mb: 3 }}
      >
        Back To Dashboard
      </Button>

      {priorityNotifications.map((item) => (
        <Card
          key={item.id}
          sx={{
            mb: 2,
            borderRadius: 3,
            borderLeft: "6px solid #ff9800",
          }}
        >
          <CardContent>
            <Typography variant="h6" fontWeight={600}>
              {item.title}
            </Typography>

            <Chip
              label={item.type}
              color="warning"
              sx={{ mt: 1 }}
            />

            <Typography sx={{ mt: 2 }}>
              Priority Score: {item.priority}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
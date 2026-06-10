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

const notifications = [
  {
    id: 1,
    title: "Microsoft Placement Drive",
    type: "Placement",
    date: "2026-06-09",
  },
  {
    id: 2,
    title: "Semester Result Published",
    type: "Result",
    date: "2026-06-08",
  },
  {
    id: 3,
    title: "Tech Fest Registration",
    type: "Event",
    date: "2026-06-07",
  },
  {
    id: 4,
    title: "Amazon Hiring Challenge",
    type: "Placement",
    date: "2026-06-10",
  },
  {
    id: 5,
    title: "Workshop on AI",
    type: "Event",
    date: "2026-06-10",
  },
];

export default function AllNotifications() {
  return (
    <Box p={4} bgcolor="#f5f7fb" minHeight="100vh">
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        All Notifications
      </Typography>

      <Button
        component={Link}
        href="/"
        variant="contained"
        sx={{ mb: 3 }}
      >
        Back To Dashboard
      </Button>

      {notifications.map((item) => (
        <Card
          key={item.id}
          sx={{
            mb: 2,
            borderRadius: 3,
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              fontWeight={600}
            >
              {item.title}
            </Typography>

            <Chip
              label={item.type}
              sx={{ mt: 1 }}
            />

            <Typography mt={2}>
              {item.date}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
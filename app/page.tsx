"use client";

import { useEffect, useMemo, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  MenuItem,
  Chip,
  Button,
  Badge,
} from "@mui/material";

import Grid from "@mui/material/Grid";

import NotificationsIcon from "@mui/icons-material/Notifications";
import MarkEmailUnreadIcon from "@mui/icons-material/MarkEmailUnread";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";

interface Notification {
  id: number;
  title: string;
  type: "Placement" | "Result" | "Event";
  date: string;
}

const data: Notification[] = [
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

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [topN, setTopN] = useState(10);
  const [read, setRead] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(
      "readNotifications"
    );

    if (saved) {
      setRead(JSON.parse(saved));
    }
  }, []);

  const markAsRead = (id: number) => {
    if (read.includes(id)) return;

    const updated = [...read, id];

    setRead(updated);

    localStorage.setItem(
      "readNotifications",
      JSON.stringify(updated)
    );
  };

  const getPriorityScore = (
    type: string,
    date: string
  ) => {
    let weight = 0;

    if (type === "Placement") weight = 100;
    else if (type === "Result") weight = 70;
    else weight = 40;

    const recency =
      new Date(date).getTime() / 1000000000;

    return weight + recency;
  };

  const filtered = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch =
        item.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        item.type === filter;

      return (
        matchesSearch && matchesFilter
      );
    });
  }, [search, filter]);

  const priorityNotifications =
    [...filtered]
      .filter(
        (item) => !read.includes(item.id)
      )
      .sort(
        (a, b) =>
          getPriorityScore(
            b.type,
            b.date
          ) -
          getPriorityScore(
            a.type,
            a.date
          )
      )
      .slice(0, topN);

  const unreadCount =
    data.length - read.length;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
        p: 4,
      }}
    >
      {/* Header */}
      <Box
        display="flex"
        alignItems="center"
        gap={2}
        mb={4}
      >
        <NotificationsIcon
          sx={{
            fontSize: 42,
            color: "#1976d2",
          }}
        />

        <Typography
          variant="h4"
          fontWeight={700}
        >
          Campus Notification Dashboard
        </Typography>
      </Box>

      {/* Navigation */}
      <Box
        display="flex"
        gap={2}
        mb={4}
      >
        <Button
          variant="contained"
          href="/"
        >
          Dashboard
        </Button>

        <Button
          variant="outlined"
          href="/all"
        >
          All Notifications
        </Button>

        <Button
          variant="outlined"
          href="/priority"
        >
          Priority Notifications
        </Button>
      </Box>

      {/* Stat Cards */}
      <Grid
        container
        spacing={3}
        sx={{ mb: 5 }}
      >
        <Grid size={{ xs: 12, md: 4 }}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#1976d2,#42a5f5)",
              color: "white",
              borderRadius: 4,
            }}
          >
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
              >
                <Box>
                  <Typography variant="h6">
                    Total
                  </Typography>

                  <Typography
                    variant="h3"
                    fontWeight={700}
                  >
                    {data.length}
                  </Typography>
                </Box>

                <NotificationsIcon
                  sx={{
                    fontSize: 50,
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#2e7d32,#66bb6a)",
              color: "white",
              borderRadius: 4,
            }}
          >
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
              >
                <Box>
                  <Typography variant="h6">
                    Unread
                  </Typography>

                  <Typography
                    variant="h3"
                    fontWeight={700}
                  >
                    {unreadCount}
                  </Typography>
                </Box>

                <MarkEmailUnreadIcon
                  sx={{
                    fontSize: 50,
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#ed6c02,#ff9800)",
              color: "white",
              borderRadius: 4,
            }}
          >
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
              >
                <Box>
                  <Typography variant="h6">
                    Priority
                  </Typography>

                  <Typography
                    variant="h3"
                    fontWeight={700}
                  >
                    {
                      priorityNotifications.length
                    }
                  </Typography>
                </Box>

                <PriorityHighIcon
                  sx={{
                    fontSize: 50,
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Grid
        container
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label="Search"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />
        </Grid>

        <Grid size={{ xs: 6, md: 3 }}>
          <TextField
            select
            fullWidth
            label="Filter"
            value={filter}
            onChange={(e) =>
              setFilter(
                e.target.value
              )
            }
          >
            <MenuItem value="All">
              All
            </MenuItem>
            <MenuItem value="Placement">
              Placement
            </MenuItem>
            <MenuItem value="Result">
              Result
            </MenuItem>
            <MenuItem value="Event">
              Event
            </MenuItem>
          </TextField>
        </Grid>

        <Grid size={{ xs: 6, md: 3 }}>
          <TextField
            select
            fullWidth
            label="Top N"
            value={topN}
            onChange={(e) =>
              setTopN(
                Number(
                  e.target.value
                )
              )
            }
          >
            <MenuItem value={5}>
              Top 5
            </MenuItem>
            <MenuItem value={10}>
              Top 10
            </MenuItem>
            <MenuItem value={15}>
              Top 15
            </MenuItem>
            <MenuItem value={20}>
              Top 20
            </MenuItem>
          </TextField>
        </Grid>
      </Grid>

      {/* Priority */}
      <Typography
        variant="h5"
        fontWeight={700}
        mb={2}
      >
        Priority Notifications
      </Typography>

      <Grid
        container
        spacing={2}
        sx={{ mb: 5 }}
      >
        {priorityNotifications.map(
          (item) => (
            <Grid
              key={item.id}
              size={{
                xs: 12,
                md: 6,
              }}
            >
             <Card
  sx={{
    borderRadius: 4,
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    transition: "0.3s",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
    },
  }}
>
  <CardContent>
    <Badge
      color="error"
      variant="dot"
      invisible={read.includes(item.id)}
    >
      <Typography variant="h6">
        {item.title}
      </Typography>
    </Badge>

    <Box mt={1}>
      <Chip
        label={item.type}
        color="primary"
      />
    </Box>

    <Typography mt={2}>
      {item.date}
    </Typography>

    <Button
      variant="contained"
      sx={{ mt: 2 }}
      disabled={read.includes(item.id)}
      onClick={() =>
        markAsRead(item.id)
      }
    >
      {read.includes(item.id)
        ? "Read"
        : "Mark Read"}
    </Button>
  </CardContent>
</Card>
            </Grid>
          )
        )}
      </Grid>

      {/* Footer */}
      <Box
        mt={6}
        textAlign="center"
      >
        <Typography color="text.secondary">
          Affordmed Campus Notification
          System
        </Typography>
      </Box>
    </Box>
  );
}
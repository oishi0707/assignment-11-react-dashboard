import { useMemo, useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import ShoppingBagRoundedIcon from '@mui/icons-material/ShoppingBagRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import {
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { orders, orderCategories, orderStatuses, statusColors } from './data/orders.js';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
});

const compactCurrency = (value) => {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}k`;
  return `₹${value}`;
};

const formatDate = (dateString) => new Date(`${dateString}T00:00:00`).toLocaleDateString('en-IN', {
  day: '2-digit', month: 'short', year: 'numeric'
});

function StatCard({ title, value, note, icon, iconClass }) {
  return (
    <Paper className="stat-card" elevation={0}>
      <Box className={`stat-icon ${iconClass}`}>{icon}</Box>
      <Box className="stat-copy">
        <Typography className="stat-title">{title}</Typography>
        <Typography className="stat-value">{value}</Typography>
        <Typography className="stat-note">{note}</Typography>
      </Box>
    </Paper>
  );
}

function StatusChip({ status }) {
  const color = statusColors[status] || '#667085';
  return (
    <Chip
      size="small"
      label={status}
      className="status-chip"
      sx={{
        color,
        backgroundColor: `${color}17`,
        border: `1px solid ${color}35`
      }}
    />
  );
}

function TrendTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const values = Object.fromEntries(payload.map((entry) => [entry.dataKey, entry.value]));
  return (
    <Paper className="chart-tooltip" elevation={3}>
      <Typography className="tooltip-date">{label}</Typography>
      {values.revenue !== undefined && <Typography className="tooltip-line">Revenue: <strong>{currency.format(values.revenue)}</strong></Typography>}
      {values.sales !== undefined && <Typography className="tooltip-line">Units sold: <strong>{values.sales}</strong></Typography>}
    </Paper>
  );
}

function StatusTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <Paper className="chart-tooltip" elevation={3}>
      <Typography className="tooltip-date">{item.name}</Typography>
      <Typography className="tooltip-line"><strong>{item.value}</strong> orders</Typography>
    </Paper>
  );
}

export default function App() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesStart = !startDate || order.date >= startDate;
      const matchesEnd = !endDate || order.date <= endDate;
      const matchesCategory = category === 'All' || order.category === category;
      const matchesStatus = status === 'All' || order.status === status;
      return matchesStart && matchesEnd && matchesCategory && matchesStatus;
    });
  }, [startDate, endDate, category, status]);

  const totals = useMemo(() => {
    const revenue = filteredOrders.reduce((sum, order) => sum + order.amount, 0);
    const sales = filteredOrders.reduce((sum, order) => sum + order.quantity, 0);
    const customers = new Set(filteredOrders.map((order) => order.email)).size;
    return { revenue, sales, orderCount: filteredOrders.length, customers };
  }, [filteredOrders]);

  const trendData = useMemo(() => {
    const grouped = new Map();
    filteredOrders.forEach((order) => {
      const date = new Date(`${order.date}T00:00:00`);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (!grouped.has(key)) {
        grouped.set(key, {
          month: date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
          revenue: 0,
          sales: 0,
          sortKey: key
        });
      }
      const month = grouped.get(key);
      month.revenue += order.amount;
      month.sales += order.quantity;
    });
    return [...grouped.values()].sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  }, [filteredOrders]);

  const statusData = useMemo(() => orderStatuses.map((name) => ({
    name,
    value: filteredOrders.filter((order) => order.status === name).length
  })).filter((item) => item.value > 0), [filteredOrders]);

  const recentOrders = useMemo(() => [...filteredOrders]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 8), [filteredOrders]);

  const clearFilters = () => {
    setStartDate('');
    setEndDate('');
    setCategory('All');
    setStatus('All');
  };

  const dateRangeError = Boolean(startDate && endDate && startDate > endDate);
  const displayedOrders = dateRangeError ? [] : filteredOrders;
  const displayedRevenue = dateRangeError ? 0 : totals.revenue;
  const displayedSales = dateRangeError ? 0 : totals.sales;
  const displayedCustomers = dateRangeError ? 0 : totals.customers;

  return (
    <Box className="app-shell">
      <Box component="aside" className="sidebar">
        <Box className="brand-row">
          <Box className="brand-mark"><DashboardRoundedIcon /></Box>
          <Typography className="brand-name">OrderDesk</Typography>
        </Box>
        <Typography className="sidebar-caption">WORKSPACE</Typography>
        <Box className="nav-item active">
          <DashboardRoundedIcon fontSize="small" />
          <span>Overview</span>
        </Box>
        <Box className="sidebar-bottom">
          <Box className="sidebar-mini-icon"><ReceiptLongRoundedIcon fontSize="small" /></Box>
          <Typography className="sidebar-bottom-title">Order analytics</Typography>
          <Typography className="sidebar-bottom-copy">A simple view of your store activity.</Typography>
        </Box>
      </Box>

      <Box component="main" className="main-content">
        <Box className="topbar">
          <Box>
            <Typography className="eyebrow">DASHBOARD / OVERVIEW</Typography>
            <Typography component="h1" className="page-title">Order overview</Typography>
            <Typography className="page-subtitle">A quick look at what’s happening across your store.</Typography>
          </Box>
          <Box className="profile-area">
            <Box className="profile-copy">
              <Typography className="profile-name">Admin</Typography>
              <Typography className="profile-role">Store manager</Typography>
            </Box>
            <Avatar className="profile-avatar">A</Avatar>
          </Box>
        </Box>

        <Paper className="filter-panel" elevation={0}>
          <Box className="filter-heading">
            <Box className="filter-heading-left">
              <FilterAltOutlinedIcon fontSize="small" />
              <Typography className="filter-title">Filter orders</Typography>
            </Box>
            <Button size="small" startIcon={<RestartAltRoundedIcon />} onClick={clearFilters} className="clear-button">
              Clear filters
            </Button>
          </Box>
          <Divider className="filter-divider" />
          <Box className="filter-fields">
            <TextField
              label="From date"
              type="date"
              size="small"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              InputLabelProps={{ shrink: true }}
              inputProps={{ max: endDate || undefined }}
              fullWidth
            />
            <TextField
              label="To date"
              type="date"
              size="small"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
              InputLabelProps={{ shrink: true }}
              inputProps={{ min: startDate || undefined }}
              fullWidth
            />
            <FormControl size="small" fullWidth>
              <Select value={category} onChange={(event) => setCategory(event.target.value)} displayEmpty inputProps={{ 'aria-label': 'Filter by category' }}>
                <MenuItem value="All">All categories</MenuItem>
                {orderCategories.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl size="small" fullWidth>
              <Select value={status} onChange={(event) => setStatus(event.target.value)} displayEmpty inputProps={{ 'aria-label': 'Filter by status' }}>
                <MenuItem value="All">All statuses</MenuItem>
                {orderStatuses.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
              </Select>
            </FormControl>
          </Box>
          {dateRangeError && <Typography className="filter-error">The start date must be earlier than or equal to the end date.</Typography>}
        </Paper>

        <Box className="section-heading">
          <Typography component="h2" className="section-title">Performance at a glance</Typography>
          <Typography className="section-note">Based on the selected filters</Typography>
        </Box>

        <Box className="stats-grid">
          <StatCard title="Revenue" value={currency.format(displayedRevenue)} note="Total order value" icon={<AttachMoneyRoundedIcon />} iconClass="revenue-icon" />
          <StatCard title="Sales" value={displayedSales.toLocaleString('en-IN')} note="Units sold" icon={<ShoppingBagRoundedIcon />} iconClass="sales-icon" />
          <StatCard title="Orders" value={(dateRangeError ? 0 : totals.orderCount).toLocaleString('en-IN')} note="Orders in this view" icon={<Inventory2RoundedIcon />} iconClass="orders-icon" />
          <StatCard title="Customers" value={displayedCustomers.toLocaleString('en-IN')} note="Unique customers" icon={<PeopleAltRoundedIcon />} iconClass="customers-icon" />
        </Box>

        <Box className="charts-grid">
          <Paper className="chart-panel" elevation={0}>
            <Box className="panel-heading">
              <Box>
                <Typography component="h2" className="panel-title">Revenue & sales trend</Typography>
                <Typography className="panel-subtitle">Monthly revenue and units sold</Typography>
              </Box>
              <Chip label="Line chart" size="small" className="chart-type-chip" />
            </Box>
            <Box className="chart-area">
              {dateRangeError || trendData.length === 0 ? (
                <Box className="empty-chart">No trend data for the selected filters.</Box>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 10, right: 12, left: 2, bottom: 2 }}>
                    <CartesianGrid stroke="#edf0f4" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#7a8494', fontSize: 12 }} dy={9} />
                    <YAxis yAxisId="revenue" tickFormatter={compactCurrency} tickLine={false} axisLine={false} tick={{ fill: '#7a8494', fontSize: 11 }} width={58} />
                    <YAxis yAxisId="sales" orientation="right" tickLine={false} axisLine={false} tick={{ fill: '#7a8494', fontSize: 11 }} width={32} />
                    <Tooltip content={<TrendTooltip />} />
                    <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: 12, paddingBottom: 12 }} />
                    <Line yAxisId="revenue" type="monotone" dataKey="revenue" name="Revenue" stroke="#315b8a" strokeWidth={2.7} dot={{ r: 3, fill: '#315b8a', strokeWidth: 0 }} activeDot={{ r: 5 }} />
                    <Line yAxisId="sales" type="monotone" dataKey="sales" name="Units sold" stroke="#e39a39" strokeWidth={2.7} dot={{ r: 3, fill: '#e39a39', strokeWidth: 0 }} activeDot={{ r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </Box>
          </Paper>

          <Paper className="chart-panel status-panel" elevation={0}>
            <Box className="panel-heading">
              <Box>
                <Typography component="h2" className="panel-title">Order status</Typography>
                <Typography className="panel-subtitle">Current order breakdown</Typography>
              </Box>
              <Chip label="Pie chart" size="small" className="chart-type-chip" />
            </Box>
            <Box className="pie-area">
              {dateRangeError || statusData.length === 0 ? (
                <Box className="empty-chart">No orders to show.</Box>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="46%" innerRadius={55} outerRadius={88} paddingAngle={3} stroke="none">
                      {statusData.map((entry) => <Cell key={entry.name} fill={statusColors[entry.name]} />)}
                    </Pie>
                    <Tooltip content={<StatusTooltip />} />
                    <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </Box>
          </Paper>
        </Box>

        <Paper className="orders-panel" elevation={0}>
          <Box className="orders-heading">
            <Box>
              <Typography component="h2" className="panel-title">Recent orders</Typography>
              <Typography className="panel-subtitle">Latest orders matching your filters</Typography>
            </Box>
            <Chip label={`${displayedOrders.length} shown`} size="small" className="count-chip" />
          </Box>
          <TableContainer>
            <Table size="small" className="orders-table" aria-label="Recent orders">
              <TableHead>
                <TableRow>
                  <TableCell>Order ID</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Product</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {recentOrders.length > 0 && !dateRangeError ? recentOrders.map((order) => (
                  <TableRow hover key={order.id}>
                    <TableCell className="order-id">{order.id}</TableCell>
                    <TableCell>
                      <Typography className="customer-name">{order.customer}</Typography>
                      <Typography className="customer-email">{order.email}</Typography>
                    </TableCell>
                    <TableCell>{order.product}</TableCell>
                    <TableCell>{order.category}</TableCell>
                    <TableCell>{formatDate(order.date)}</TableCell>
                    <TableCell align="right" className="amount-cell">{currency.format(order.amount)}</TableCell>
                    <TableCell><StatusChip status={order.status} /></TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={7} align="center" className="no-orders-cell">
                      No orders found. Try changing or clearing the filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <Box className="table-footer">
            <Typography>Showing up to 8 most recent orders</Typography>
            <Typography>Sample dashboard data</Typography>
          </Box>
        </Paper>

        <Box component="footer" className="page-footer">
          <Typography>OrderDesk · React dashboard assignment</Typography>
          <Typography>Built with Material UI and Recharts</Typography>
        </Box>
      </Box>
    </Box>
  );
}

// Sample data for the dashboard. You can edit these records to try different results.
export const orders = [
  { id: 'ORD-1048', customer: 'Aanya Sharma', email: 'aanya.sharma@example.com', product: 'Wireless Headphones', category: 'Electronics', date: '2026-12-15', amount: 4999, quantity: 1, status: 'Completed' },
  { id: 'ORD-1047', customer: 'Rohan Das', email: 'rohan.das@example.com', product: 'Running Shoes', category: 'Fashion', date: '2026-12-14', amount: 3299, quantity: 1, status: 'Processing' },
  { id: 'ORD-1046', customer: 'Priya Sen', email: 'priya.sen@example.com', product: 'Smart Watch', category: 'Electronics', date: '2026-12-13', amount: 6999, quantity: 1, status: 'Pending' },
  { id: 'ORD-1045', customer: 'Arjun Roy', email: 'arjun.roy@example.com', product: 'Coffee Maker', category: 'Home', date: '2026-12-12', amount: 4499, quantity: 1, status: 'Cancelled' },
  { id: 'ORD-1044', customer: 'Meera Dutta', email: 'meera.dutta@example.com', product: 'Fiction Book Set', category: 'Books', date: '2026-12-10', amount: 1199, quantity: 3, status: 'Completed' },
  { id: 'ORD-1043', customer: 'Kabir Ghosh', email: 'kabir.ghosh@example.com', product: 'Desk Lamp', category: 'Home', date: '2026-12-08', amount: 1599, quantity: 1, status: 'Processing' },
  { id: 'ORD-1042', customer: 'Ishita Paul', email: 'ishita.paul@example.com', product: 'Yoga Mat', category: 'Fashion', date: '2026-12-05', amount: 899, quantity: 2, status: 'Completed' },
  { id: 'ORD-1041', customer: 'Sourav Mitra', email: 'sourav.mitra@example.com', product: 'Bluetooth Speaker', category: 'Electronics', date: '2026-12-02', amount: 2499, quantity: 1, status: 'Pending' },
  { id: 'ORD-1040', customer: 'Tina Roy', email: 'tina.roy@example.com', product: 'Cotton Bedsheet', category: 'Home', date: '2026-11-28', amount: 1899, quantity: 2, status: 'Completed' },
  { id: 'ORD-1039', customer: 'Aanya Sharma', email: 'aanya.sharma@example.com', product: 'Classic Backpack', category: 'Fashion', date: '2026-11-24', amount: 2199, quantity: 1, status: 'Completed' },
  { id: 'ORD-1038', customer: 'Dev Banerjee', email: 'dev.banerjee@example.com', product: 'Smart Watch', category: 'Electronics', date: '2026-11-20', amount: 6999, quantity: 1, status: 'Processing' },
  { id: 'ORD-1037', customer: 'Nisha Paul', email: 'nisha.paul@example.com', product: 'Cookware Set', category: 'Home', date: '2026-11-16', amount: 3899, quantity: 1, status: 'Cancelled' },
  { id: 'ORD-1036', customer: 'Rohan Das', email: 'rohan.das@example.com', product: 'Mystery Novel', category: 'Books', date: '2026-11-12', amount: 649, quantity: 2, status: 'Completed' },
  { id: 'ORD-1035', customer: 'Ananya Bose', email: 'ananya.bose@example.com', product: 'Wireless Mouse', category: 'Electronics', date: '2026-10-29', amount: 1299, quantity: 1, status: 'Completed' },
  { id: 'ORD-1034', customer: 'Kabir Ghosh', email: 'kabir.ghosh@example.com', product: 'Casual T-Shirt', category: 'Fashion', date: '2026-10-24', amount: 799, quantity: 2, status: 'Pending' },
  { id: 'ORD-1033', customer: 'Moumita Pal', email: 'moumita.pal@example.com', product: 'Table Fan', category: 'Home', date: '2026-10-19', amount: 2799, quantity: 1, status: 'Processing' },
  { id: 'ORD-1032', customer: 'Sourav Mitra', email: 'sourav.mitra@example.com', product: 'Programming Guide', category: 'Books', date: '2026-10-13', amount: 999, quantity: 1, status: 'Completed' },
  { id: 'ORD-1031', customer: 'Priya Sen', email: 'priya.sen@example.com', product: 'Power Bank', category: 'Electronics', date: '2026-10-07', amount: 1799, quantity: 1, status: 'Cancelled' },
  { id: 'ORD-1030', customer: 'Meera Dutta', email: 'meera.dutta@example.com', product: 'Travel Backpack', category: 'Fashion', date: '2026-09-27', amount: 2599, quantity: 1, status: 'Completed' },
  { id: 'ORD-1029', customer: 'Dev Banerjee', email: 'dev.banerjee@example.com', product: 'LED Bulb Pack', category: 'Home', date: '2026-09-21', amount: 599, quantity: 3, status: 'Processing' },
  { id: 'ORD-1028', customer: 'Tina Roy', email: 'tina.roy@example.com', product: 'Cookbook', category: 'Books', date: '2026-09-15', amount: 499, quantity: 1, status: 'Completed' },
  { id: 'ORD-1027', customer: 'Ishita Paul', email: 'ishita.paul@example.com', product: 'Running Shoes', category: 'Fashion', date: '2026-09-09', amount: 3299, quantity: 1, status: 'Pending' },
  { id: 'ORD-1026', customer: 'Arjun Roy', email: 'arjun.roy@example.com', product: 'Kitchen Storage Set', category: 'Home', date: '2026-08-29', amount: 1499, quantity: 2, status: 'Completed' },
  { id: 'ORD-1025', customer: 'Ananya Bose', email: 'ananya.bose@example.com', product: 'USB-C Hub', category: 'Electronics', date: '2026-08-20', amount: 2399, quantity: 1, status: 'Cancelled' },
  { id: 'ORD-1024', customer: 'Nisha Paul', email: 'nisha.paul@example.com', product: 'Novel Collection', category: 'Books', date: '2026-08-12', amount: 1399, quantity: 3, status: 'Completed' },
  { id: 'ORD-1023', customer: 'Moumita Pal', email: 'moumita.pal@example.com', product: 'Bluetooth Keyboard', category: 'Electronics', date: '2026-07-25', amount: 1899, quantity: 1, status: 'Processing' },
  { id: 'ORD-1022', customer: 'Aanya Sharma', email: 'aanya.sharma@example.com', product: 'Water Bottle', category: 'Home', date: '2026-07-14', amount: 399, quantity: 2, status: 'Completed' },
  { id: 'ORD-1021', customer: 'Rohan Das', email: 'rohan.das@example.com', product: 'Graphic T-Shirt', category: 'Fashion', date: '2026-07-05', amount: 699, quantity: 1, status: 'Pending' }
];

export const orderStatuses = ['Completed', 'Processing', 'Pending', 'Cancelled'];
export const orderCategories = ['Electronics', 'Fashion', 'Home', 'Books'];

export const statusColors = {
  Completed: '#2e7d32',
  Processing: '#1976d2',
  Pending: '#ed6c02',
  Cancelled: '#d32f2f'
};

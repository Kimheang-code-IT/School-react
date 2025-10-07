export const topNavigation = [
  {
    id: "dashboard",
    label: "Dashboard",
    description: "System overview with KPI cards and performance charts",
    defaultPath: "/",
    sidebar: [
      {
        id: "dashboard-overview",
        label: "Overview",
        path: "/",
        description: "Summary cards, income vs outcome, student trend",
      },
      {
        id: "dashboard-tracking",
        label: "Tracking Analytics",
        path: "/tracking",
        description: "Borrow trends, payment deadlines, calendar view",
      },
    ],
  },
  {
    id: "student",
    label: "Students",
    description: "Student registration, payments, and academic lifecycle",
    defaultPath: "/student",
    sidebar: [
      {
        id: "student-main",
        label: "Student Hub",
        path: "/student",
        description: "At-a-glance student metrics and quick links",
      },
      {
        id: "student-register",
        label: "Student & Register & Online",
        path: "/student/register",
        description: "Online enrolment form and student roster",
      },
      {
        id: "student-class",
        label: "Class Management",
        path: "/student/class",
        description: "Class creation, scheduling, and assignments",
      },
      {
        id: "student-deadline",
        label: "Student & Deadline",
        path: "/student/deadline",
        description: "Exam, assignment, and fee reminders",
      },
      {
        id: "student-payment",
        label: "Student & Payment",
        path: "/student/payment",
        description: "Tuition tracking, invoices, and receipts",
      },
      {
        id: "student-book",
        label: "Student & Book",
        path: "/student/book",
        description: "Borrowed materials and library integration",
      },
      {
        id: "student-graduated",
        label: "Student & Graduated",
        path: "/student/graduated",
        description: "Graduation checklist and export tools",
      },
    ],
  },
  {
    id: "stock",
    label: "Stock",
    description: "Inventory categories, product catalog, POS, and reports",
    defaultPath: "/stock",
    sidebar: [
      {
        id: "stock-main",
        label: "Stock Hub",
        path: "/stock",
        description: "Inventory snapshot and quick stock actions",
      },
      {
        id: "stock-category",
        label: "Category",
        path: "/stock/category",
        description: "Manage book and product categories",
      },
      {
        id: "stock-product",
        label: "Product",
        path: "/stock/product",
        description: "Product CRUD with suppliers and images",
      },
      {
        id: "stock-pos",
        label: "POS",
        path: "/stock/pos",
        description: "Quick sales entry with invoicing",
      },
      {
        id: "stock-report",
        label: "Stock Report",
        path: "/stock/report",
        description: "Low stock alerts and profit analysis",
      },
    ],
  },
  {
    id: "employee",
    label: "Employee",
    description: "HR suite covering onboarding through payroll",
    defaultPath: "/employee",
    sidebar: [
      {
        id: "employee-main",
        label: "Employee Hub",
        path: "/employee",
        description: "Workforce snapshot and quick staff tools",
      },
      {
        id: "employee-register",
        label: "Employee & Register & Gen Card",
        path: "/employee/register",
        description: "Staff onboarding and ID generation",
      },
      {
        id: "employee-attendance",
        label: "Employee & Attendance",
        path: "/employee/attendance",
        description: "Attendance logs and rate analytics",
      },
      {
        id: "employee-salary",
        label: "Employee & Salary",
        path: "/employee/salary",
        description: "Payroll automation with bonuses and deductions",
      },
      {
        id: "employee-schedule",
        label: "Employee & Schedule",
        path: "/employee/schedule",
        description: "Shift planning and availability",
      },
    ],
  },
  {
    id: "investment",
    label: "Investment",
    description: "Partner contributions and expense tracking",
    defaultPath: "/investment",
    sidebar: [
      {
        id: "investment-main",
        label: "Investment Hub",
        path: "/investment",
        description: "Financial snapshot for investors and capital",
      },
      {
        id: "investment-members",
        label: "Members",
        path: "/investment/members",
        description: "Investor profiles and contribution history",
      },
      {
        id: "investment-paying-other",
        label: "Paying Other",
        path: "/investment/paying-other",
        description: "Operational expense management",
      },
      {
        id: "investment-paying-table",
        label: "Paying Table",
        path: "/investment/paying-table",
        description: "Categorised expense registers and filters",
      },
    ],
  },
  {
    id: "reports",
    label: "Reports",
    description: "Export-ready analytics across the organisation",
    defaultPath: "/reports",
    sidebar: [
      {
        id: "reports-overview",
        label: "Reports Hub",
        path: "/reports",
        description: "Snapshot of available analytics and exports",
      },
      {
        id: "reports-student",
        label: "Student Report",
        path: "/reports/student",
        description: "Registration, fees, class, and status",
      },
      {
        id: "reports-finance",
        label: "Finance Report",
        path: "/reports/finance",
        description: "Income versus outcome insights",
      },
      {
        id: "reports-attendance",
        label: "Attendance Report",
        path: "/reports/attendance",
        description: "Student and employee presence tracking",
      },
      {
        id: "reports-book",
        label: "Book Report",
        path: "/reports/book",
        description: "Borrowed, returned, and lost books",
      },
      {
        id: "reports-stock",
        label: "Stock Report",
        path: "/reports/stock",
        description: "Inventory valuation and supplier summary",
      },
    ],
  },
];

export const findActiveNavigation = (pathname) => {
  const menu =
    topNavigation.find((entry) =>
      entry.sidebar.some((item) => pathname === item.path || pathname.startsWith(`${item.path}/`))
    ) || topNavigation[0];

  const item =
    menu.sidebar.find((sub) => pathname === sub.path || pathname.startsWith(`${sub.path}/`)) ||
    menu.sidebar[0];

  return { menu, item };
};

export const flattenSidebarItems = () =>
  topNavigation.flatMap((menu) => menu.sidebar.map((item) => ({ ...item, menu: menu.id })));

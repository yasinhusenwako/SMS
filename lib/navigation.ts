import {
  LayoutDashboard,
  School,
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  ClipboardList,
  FileText,
  DollarSign,
  MessageSquare,
  Bell,
  BarChart3,
  Settings,
  UserCircle,
  UsersRound,
  CheckSquare,
  Trophy,
  FileBarChart,
  Clock,
  CreditCard,
  Receipt,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  title: string
  href: string
  icon: LucideIcon
  badge?: number
  children?: NavItem[]
}

export interface NavGroup {
  title?: string
  items: NavItem[]
}

export const navigationConfig: NavGroup[] = [
  {
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "School",
    items: [
      {
        title: "School Profile",
        href: "/school/profile",
        icon: School,
      },
      {
        title: "Academic Years",
        href: "/school/academic-years",
        icon: Calendar,
      },
      {
        title: "Classes & Sections",
        href: "/school/classes",
        icon: BookOpen,
      },
      {
        title: "Subjects",
        href: "/school/subjects",
        icon: ClipboardList,
      },
      {
        title: "Calendar",
        href: "/school/calendar",
        icon: Calendar,
      },
    ],
  },
  {
    title: "People",
    items: [
      {
        title: "Students",
        href: "/students",
        icon: GraduationCap,
      },
      {
        title: "Parents / Guardians",
        href: "/parents",
        icon: UsersRound,
      },
      {
        title: "Teachers",
        href: "/teachers",
        icon: UserCircle,
      },
      {
        title: "Staff",
        href: "/staff",
        icon: Users,
      },
    ],
  },
  {
    title: "Academic",
    items: [
      {
        title: "Attendance",
        href: "/academic/attendance",
        icon: CheckSquare,
      },
      {
        title: "Assessments",
        href: "/academic/assessments",
        icon: FileText,
      },
      {
        title: "Examinations",
        href: "/academic/examinations",
        icon: Trophy,
      },
      {
        title: "Results",
        href: "/academic/results",
        icon: FileBarChart,
      },
      {
        title: "Timetable",
        href: "/academic/timetable",
        icon: Clock,
      },
    ],
  },
  {
    title: "Finance",
    items: [
      {
        title: "Fee Structures",
        href: "/finance/fee-structures",
        icon: DollarSign,
      },
      {
        title: "Invoices",
        href: "/finance/invoices",
        icon: FileText,
      },
      {
        title: "Payments",
        href: "/finance/payments",
        icon: CreditCard,
      },
      {
        title: "Reports",
        href: "/finance/reports",
        icon: Receipt,
      },
    ],
  },
  {
    title: "Communication",
    items: [
      {
        title: "Announcements",
        href: "/communication/announcements",
        icon: MessageSquare,
      },
      {
        title: "Notifications",
        href: "/communication/notifications",
        icon: Bell,
      },
    ],
  },
  {
    items: [
      {
        title: "Reports",
        href: "/reports",
        icon: BarChart3,
      },
      {
        title: "Settings",
        href: "/settings",
        icon: Settings,
      },
    ],
  },
]

import {
  BriefcaseBusiness,
  CalendarDays,
  CalendarRange,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Users,
} from 'lucide-react';

export const navigation = [
  {
    title: '대시보드',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    title: '접수 내역',
    href: '/receipts',
    icon: FileText,
  },
  {
    title: '의뢰인 정보',
    href: '/clients',
    icon: Users,
  },
  {
    title: '사건 관리',
    href: '/cases',
    icon: BriefcaseBusiness,
  },
  {
    title: '의뢰인 컨펌 현황',
    href: '/confirmations',
    icon: ClipboardCheck,
  },
  {
    title: '선고기일 관리',
    href: '/hearings',
    icon: CalendarDays,
  },
  {
    title: '통합 캘린더',
    href: '/calendar',
    icon: CalendarRange,
  },
] as const;

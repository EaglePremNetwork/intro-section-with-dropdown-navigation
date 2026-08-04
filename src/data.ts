import iconTodo from "./assets/icon-todo.svg";
import iconCalendar from "./assets/icon-calendar.svg";
import iconReminders from "./assets/icon-reminders.svg";
import iconPlanning from "./assets/icon-planning.svg";

type Feature = {
  label: string;
  icon: string;
};

type Company = {
  label: string;
};

export const features: Feature[] = [
  {
    icon: iconTodo,
    label: "Todo List",
  },
  {
    icon: iconCalendar,
    label: "Calendar",
  },
  {
    icon: iconReminders,
    label: "Reminders",
  },
  {
    icon: iconPlanning,
    label: "Planning",
  },
];

export const companies: Company[] = [
  {
    label: "History",
  },
  {
    label: "Our Team",
  },
  {
    label: "Blog",
  },
];

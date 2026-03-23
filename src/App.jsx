import { useMemo, useState } from "react";

const initialMeetings = [
  {
    id: 1,
    name: "B3M Ground / Land Clearance",
    status: "Completed",
    purpose: "GL - PP - B3M Baiyer",
    date: "2026-03-19",
    startTime: "11:30",
    endTime: "12:00",
    meetingType: "Task",
    notification: "10 Minutes",
    minutesTaker: "JM",
  },
  {
    id: 2,
    name: "Logistics & Fencing Material delivery to Port",
    status: "Completed",
    purpose: "General Meeting",
    date: "2026-03-20",
    startTime: "11:30",
    endTime: "12:00",
    meetingType: "Task",
    notification: "10 Minutes",
    minutesTaker: "AK",
  },
  {
    id: 3,
    name: "Logistics & Site Assessment",
    status: "Completed",
    purpose: "Wabag Health Hos..",
    date: "2026-03-21",
    startTime: "11:30",
    endTime: "12:00",
    meetingType: "Task",
    notification: "10 Minutes",
    minutesTaker: "RV",
  },
  {
    id: 4,
    name: "Client Partner",
    status: "Running",
    purpose: "Wabag Health Hos..",
    date: "2026-03-23",
    startTime: "11:30",
    endTime: "12:00",
    meetingType: "Task",
    notification: "10 Minutes",
    minutesTaker: "JA",
  },
  {
    id: 5,
    name: "Supply Partner Business Development",
    status: "Coming-Up",
    purpose: "Wabag Health Hos..",
    date: "2026-03-23",
    startTime: "11:30",
    endTime: "12:00",
    meetingType: "Task",
    notification: "10 Minutes",
    minutesTaker: "PK",
  },
  {
    id: 6,
    name: "Solar Roof Site Monitoring",
    status: "Completed",
    purpose: "Social Marketing C..",
    date: "2026-03-22",
    startTime: "11:30",
    endTime: "12:00",
    meetingType: "Task",
    notification: "10 Minutes",
    minutesTaker: "RS",
  },
  {
    id: 7,
    name: "Procurement Alignment Review",
    status: "Completed",
    purpose: "Vendor quote validation",
    date: "2026-03-17",
    startTime: "09:30",
    endTime: "10:15",
    meetingType: "Task",
    notification: "15 Minutes",
    minutesTaker: "LK",
  },
  {
    id: 8,
    name: "Mechanical Site Walkthrough",
    status: "Completed",
    purpose: "Field inspection sync",
    date: "2026-03-18",
    startTime: "15:00",
    endTime: "16:00",
    meetingType: "Task",
    notification: "10 Minutes",
    minutesTaker: "HB",
  },
  {
    id: 9,
    name: "Investor Intro Call",
    status: "Running",
    purpose: "Financial progress review",
    date: "2026-03-23",
    startTime: "16:15",
    endTime: "17:00",
    meetingType: "Google Meet",
    notification: "5 Minutes",
    minutesTaker: "DG",
  },
  {
    id: 10,
    name: "Electrical Contractor Sync",
    status: "Coming-Up",
    purpose: "Cable routing approval",
    date: "2026-03-24",
    startTime: "10:30",
    endTime: "11:15",
    meetingType: "Task",
    notification: "10 Minutes",
    minutesTaker: "MT",
  },
  {
    id: 11,
    name: "Design Freeze Discussion",
    status: "Coming-Up",
    purpose: "Approve latest drawings",
    date: "2026-03-25",
    startTime: "14:00",
    endTime: "15:00",
    meetingType: "Microsoft Teams",
    notification: "15 Minutes",
    minutesTaker: "SN",
  },
  {
    id: 12,
    name: "Weekly Safety Committee",
    status: "Coming-Up",
    purpose: "Safety observations and action closure",
    date: "2026-03-27",
    startTime: "09:00",
    endTime: "09:45",
    meetingType: "In Person",
    notification: "10 Minutes",
    minutesTaker: "AR",
  },
];

const defaultFormState = {
  name: "",
  status: "Coming-Up",
  purpose: "",
  date: "2026-03-23",
  startTime: "11:30",
  endTime: "12:00",
  meetingType: "Task",
  notification: "10 Minutes",
  minutesTaker: "",
};

const statusOptions = ["Completed", "Running", "Coming-Up"];
const meetingTypeOptions = ["Task", "Google Meet", "Zoom", "Microsoft Teams", "In Person"];
const notificationOptions = ["5 Minutes", "10 Minutes", "15 Minutes", "Accepted", "Joined"];
const sectionOrder = ["Past Dates", "Today", "This Week"];
const pageTabs = [
  { id: "meetings", label: "Meetings" },
  { id: "calendar", label: "Calendar" },
  { id: "reports", label: "Reports" },
];
const today = "2026-03-23";
const weekEnd = "2026-03-29";

function IconBase({ children, className = "h-4 w-4", strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function MenuIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 7h12" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </IconBase>
  );
}

function GridIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </IconBase>
  );
}

function CalendarIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4" />
      <path d="M8 3v4" />
      <path d="M3 10h18" />
    </IconBase>
  );
}

function ListIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M9 6h11" />
      <path d="M9 12h11" />
      <path d="M9 18h11" />
      <path d="M4 6h.01" />
      <path d="M4 12h.01" />
      <path d="M4 18h.01" />
    </IconBase>
  );
}

function SearchIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-3.5-3.5" />
    </IconBase>
  );
}

function ClockIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </IconBase>
  );
}

function ChevronDownIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M6 9l6 6 6-6" />
    </IconBase>
  );
}

function ChevronLeftIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M15 18l-6-6 6-6" />
    </IconBase>
  );
}

function ChevronRightIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M9 18l6-6-6-6" />
    </IconBase>
  );
}

function BellIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M15 17H5.5a1 1 0 0 1-.8-1.6l1.3-1.8V10a6 6 0 1 1 12 0v3.6l1.3 1.8a1 1 0 0 1-.8 1.6H17" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </IconBase>
  );
}

function FilterIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 6h16" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
    </IconBase>
  );
}

function EditIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
    </IconBase>
  );
}

function TrashIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </IconBase>
  );
}

function SlidersIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 6h8" />
      <path d="M16 6h4" />
      <circle cx="14" cy="6" r="2" />
      <path d="M4 12h3" />
      <path d="M11 12h9" />
      <circle cx="9" cy="12" r="2" />
      <path d="M4 18h10" />
      <path d="M18 18h2" />
      <circle cx="16" cy="18" r="2" />
    </IconBase>
  );
}

function PdfIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M7 3h7l5 5v13H7z"
        fill="white"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14 3v5h5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 17h7" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8.5 13.5h4.5" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ExcelIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M7 3h7l5 5v13H7z"
        fill="white"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14 3v5h5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 12l4 5" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13 12l-4 5" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function getSection(date) {
  if (date < today) return "Past Dates";
  if (date === today) return "Today";
  if (date <= weekEnd) return "This Week";
  return "Later";
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(time) {
  return new Date(`2026-03-23T${time}:00`).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function getPrimaryAction(status) {
  if (status === "Running") return "Join";
  if (status === "Coming-Up") return "Accept";
  return "";
}

function getStatusTextClass(status) {
  if (status === "Completed") return "text-emerald-500";
  if (status === "Running") return "text-amber-500";
  return "text-sky-300";
}

function getLeftBorderClass(status) {
  if (status === "Completed") return "before:bg-red-300";
  return "before:bg-emerald-300";
}

function getInitials(value) {
  return value
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function Sidebar({ activePage, onPageChange }) {
  const itemBase =
    "grid h-10 w-10 place-items-center rounded-xl transition-colors";

  return (
    <aside className="hidden border-r border-[#e7ece8] bg-white md:flex md:min-h-screen md:w-[82px] md:flex-col md:items-center md:gap-7 md:px-3 md:py-5">
      <button className="grid h-10 w-10 place-items-center rounded-xl text-slate-500">
        <MenuIcon className="h-5 w-5" />
      </button>
      <div className="flex rotate-180 items-center gap-2 [writing-mode:vertical-rl]">
        <span className="h-3 w-3 rounded-full bg-[radial-gradient(circle_at_30%_30%,#b4ffcb,#49c878_65%,#22864d)] shadow-[0_0_0_4px_rgba(84,199,130,0.12)]" />
        <strong className="text-sm font-semibold text-slate-700">MEETING</strong>
      </div>
      <div className="grid gap-3">
        <button
          className={`${itemBase} ${
            activePage === "meetings"
              ? "bg-emerald-50 text-emerald-500"
              : "text-slate-400"
          }`}
          onClick={() => onPageChange("meetings")}
        >
          <GridIcon className="h-4 w-4" />
        </button>
        <button
          className={`${itemBase} ${
            activePage === "calendar"
              ? "bg-emerald-50 text-emerald-500"
              : "text-slate-400"
          }`}
          onClick={() => onPageChange("calendar")}
        >
          <CalendarIcon className="h-4 w-4" />
        </button>
        <button
          className={`${itemBase} ${
            activePage === "reports"
              ? "bg-emerald-50 text-emerald-500"
              : "text-slate-400"
          }`}
          onClick={() => onPageChange("reports")}
        >
          <ListIcon className="h-4 w-4" />
        </button>
      </div>
      <span className="mt-auto text-center text-xs font-semibold text-emerald-500">
        G Solve v0.1
      </span>
    </aside>
  );
}

function TopBar({
  searchTerm,
  statusFilter,
  rangeStart,
  rangeEnd,
  onSearchChange,
  onStatusChange,
  onRangeStartChange,
  onRangeEndChange,
  onAddClick,
}) {
  return (
    <header className="sticky top-0 z-20 flex flex-col gap-4 border-b border-[#e7ece8] bg-[linear-gradient(180deg,#fbfcfb_0%,#f4f8f5_100%)] px-1 pb-4 pt-1 xl:grid xl:grid-cols-[auto_1fr_auto] xl:items-center">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2">
          <span className="grid h-8 w-8 place-items-center rounded border border-[#d6ded8] bg-emerald-50 text-emerald-500">
            <GridIcon className="h-4 w-4" />
          </span>
          <span className="grid h-8 w-8 place-items-center rounded border border-[#d6ded8] bg-white text-slate-400">
            <CalendarIcon className="h-4 w-4" />
          </span>
          <span className="grid h-8 w-8 place-items-center rounded border border-[#d6ded8] bg-white text-slate-400">
            <ListIcon className="h-4 w-4" />
          </span>
        </div>
        <div className="text-sm text-slate-500">
          Group by: <strong className="font-semibold text-emerald-500">Date</strong>
          <ChevronDownIcon className="ml-1 inline h-3.5 w-3.5" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-self-center gap-3 text-center text-sm font-semibold text-slate-700">
        <button className="text-slate-400">
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#e7ece8] bg-white px-3 py-2">
          <input
            type="date"
            value={rangeStart}
            onChange={(event) => onRangeStartChange(event.target.value)}
            className="border-0 bg-transparent text-sm font-semibold text-slate-700 outline-none"
          />
          <span className="text-slate-400">to</span>
          <input
            type="date"
            value={rangeEnd}
            onChange={(event) => onRangeEndChange(event.target.value)}
            className="border-0 bg-transparent text-sm font-semibold text-slate-700 outline-none"
          />
        </div>
        <button className="text-slate-400">
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-slate-600">
          <ClockIcon className="h-4 w-4 text-slate-500" />
          <span>02:00:00</span>
          <span className="text-emerald-300">
            <ClockIcon className="h-3.5 w-3.5" />
          </span>
        </div>
        <label className="flex h-11 min-w-[220px] items-center gap-2 rounded-[10px] border border-[#e7ece8] bg-white px-3">
          <span className="text-slate-400">
            <SearchIcon className="h-4 w-4" />
          </span>
          <input
            className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-slate-400"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search"
          />
        </label>
        <div className="flex items-center gap-2 text-slate-400">
          <FilterIcon className="h-4 w-4" />
          <select
            className="h-11 rounded-[10px] border border-[#e7ece8] bg-white px-3 text-sm text-slate-600 outline-none"
            value={statusFilter}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value="All">All</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <button className="text-sm font-semibold text-emerald-500" onClick={onAddClick}>
          Create Meeting
        </button>
        <div className="hidden items-center gap-2 text-slate-400 lg:flex">
          <button className="rounded-md p-1 hover:bg-slate-50">
            <ChevronDownIcon className="h-4 w-4 -rotate-90" />
          </button>
          <span className="text-sm text-slate-500">Week</span>
          <ChevronDownIcon className="h-3.5 w-3.5" />
        </div>
        <div className="hidden items-center gap-2 text-slate-400 lg:flex">
          <button className="rounded-md p-1 hover:bg-slate-50">
            <SlidersIcon className="h-4 w-4" />
          </button>
          <button className="rounded-md p-1 hover:bg-slate-50 text-rose-400">
            <PdfIcon className="h-5 w-5" />
          </button>
          <button className="rounded-md p-1 hover:bg-slate-50 text-emerald-500">
            <ExcelIcon className="h-5 w-5" />
          </button>
        </div>
        <button className="text-slate-400">
          <BellIcon className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}

function SectionHeader({ title, count, isOpen, onToggle }) {
  const countBadgeClass =
    title === "This Week"
      ? "border-amber-200 text-amber-400"
      : title === "Today"
        ? "border-emerald-200 text-emerald-400"
        : "border-rose-200 text-rose-400";

  const chevronClass =
    title === "This Week" ? "text-amber-300" : "text-emerald-300";

  return (
    <button className="mb-2 flex items-center" onClick={onToggle}>
      <div className="flex items-center gap-2">
        <span className={chevronClass}>
          <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform ${isOpen ? "" : "-rotate-90"}`} />
        </span>
        <h2 className="text-[17px] font-semibold text-slate-700">{title}</h2>
        <span
          className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full border px-1.5 text-[11px] font-extrabold ${countBadgeClass}`}
        >
          {count}
        </span>
      </div>
    </button>
  );
}

function MeetingRow({ meeting, onPrimaryAction, onEdit, onDelete }) {
  const primaryAction = getPrimaryAction(meeting.status);

  return (
    <div
      className={`relative grid min-w-[1120px] grid-cols-[2.8fr_.8fr_1.1fr_.9fr_1.15fr_.8fr_.9fr_.7fr] items-center gap-3 border-b border-[#edf1ee] px-3 py-2 text-[13px] text-slate-700 before:absolute before:bottom-0 before:left-0 before:top-0 before:w-[2px] ${getLeftBorderClass(
        meeting.status
      )}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="truncate">{meeting.name}</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {primaryAction ? (
            <button
              className="rounded-full bg-[#5fdd8e] px-2.5 py-1 text-[11px] font-bold text-white"
              onClick={() => onPrimaryAction(meeting.id)}
            >
              {primaryAction}
            </button>
          ) : null}
          <button className="text-[12px] text-emerald-300" onClick={() => onEdit(meeting)}>
            <EditIcon className="h-3.5 w-3.5" />
          </button>
          <button className="text-[12px] text-rose-300" onClick={() => onDelete(meeting.id)}>
            <TrashIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className={`font-bold ${getStatusTextClass(meeting.status)}`}>{meeting.status}</div>
      <div>{meeting.purpose}</div>
      <div>{formatDate(meeting.date)}</div>
      <div>{`${formatTime(meeting.startTime)} to ${formatTime(meeting.endTime)}`}</div>
      <div>{meeting.meetingType}</div>
      <div className="flex items-center gap-2">
        <span className="text-slate-400">
          <ClockIcon className="h-3.5 w-3.5" />
        </span>
        <span>{meeting.notification}</span>
      </div>
      <div>
        <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(135deg,#ffcf8b,#5fcf90)] text-[11px] font-extrabold text-white">
          {getInitials(meeting.minutesTaker)}
        </span>
      </div>
    </div>
  );
}

function MobileMeetingCard({ meeting, onPrimaryAction, onEdit, onDelete }) {
  const primaryAction = getPrimaryAction(meeting.status);

  return (
    <article className="mb-3 rounded-2xl border border-[#e7ece8] bg-white p-4 md:hidden">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-700">{meeting.name}</h3>
        <span className={`text-xs font-bold ${getStatusTextClass(meeting.status)}`}>
          {meeting.status}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-500">{meeting.purpose}</p>
      <div className="mt-3 grid gap-1 text-sm text-slate-600">
        <span>{formatDate(meeting.date)}</span>
        <span>{`${formatTime(meeting.startTime)} - ${formatTime(meeting.endTime)}`}</span>
        <span>{meeting.meetingType}</span>
        <span>{meeting.notification}</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {primaryAction ? (
          <button
            className="rounded-full bg-[#5fdd8e] px-3 py-1 text-xs font-bold text-white"
            onClick={() => onPrimaryAction(meeting.id)}
          >
            {primaryAction}
          </button>
        ) : null}
        <button className="text-sm text-emerald-400" onClick={() => onEdit(meeting)}>
          Edit
        </button>
        <button className="text-sm text-rose-300" onClick={() => onDelete(meeting.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

function MeetingSection({
  title,
  meetings,
  isOpen,
  onToggle,
  onPrimaryAction,
  onEdit,
  onDelete,
  onAddClick,
}) {
  return (
    <section className="pt-5">
      <SectionHeader title={title} count={meetings.length} isOpen={isOpen} onToggle={onToggle} />

      {isOpen ? (
      <div className="hidden overflow-auto border border-[#e7ece8] bg-white md:block">
        <div className="grid min-w-[1120px] grid-cols-[2.8fr_.8fr_1.1fr_.9fr_1.15fr_.8fr_.9fr_.7fr] items-center gap-3 border-b border-[#e7ece8] px-3 py-2 text-[12px] text-slate-400">
          <span>Meeting Name</span>
          <span>Status</span>
          <span>Purpose of Meeting</span>
          <span>Date</span>
          <span>Start & End Time</span>
          <span>Meeting Type</span>
          <span>Notification</span>
          <span>Minutes Taker</span>
        </div>

        {meetings.map((meeting) => (
          <MeetingRow
            key={meeting.id}
            meeting={meeting}
            onPrimaryAction={onPrimaryAction}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}

        {title === "Today" ? (
          <button
            className="w-full px-3 py-2 text-left text-sm font-medium text-emerald-500"
            onClick={onAddClick}
          >
            + Add
          </button>
        ) : null}
      </div>
      ) : null}

      {isOpen ? (
      <div className="md:hidden">
        {meetings.map((meeting) => (
          <MobileMeetingCard
            key={meeting.id}
            meeting={meeting}
            onPrimaryAction={onPrimaryAction}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
      ) : null}
    </section>
  );
}

function SummaryCard({ label, value, tone }) {
  return (
    <div className={`rounded-2xl border px-4 py-4 ${tone}`}>
      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
        {label}
      </div>
      <div className="mt-2 text-2xl font-bold text-slate-700">{value}</div>
    </div>
  );
}

function CalendarPage({ meetings }) {
  const days = [
    { day: "Mon", date: "23", events: 3, active: true },
    { day: "Tue", date: "24", events: 2 },
    { day: "Wed", date: "25", events: 4 },
    { day: "Thu", date: "26", events: 1 },
    { day: "Fri", date: "27", events: 2 },
    { day: "Sat", date: "28", events: 1 },
    { day: "Sun", date: "29", events: 0 },
  ];

  const todayMeetings = meetings.filter((meeting) => getSection(meeting.date) === "Today");
  const weekMeetings = meetings.filter((meeting) => getSection(meeting.date) === "This Week");

  return (
    <section className="pt-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-700">Calendar View</h2>
          <p className="mt-1 text-sm text-slate-500">
            Weekly planning for meetings and upcoming actions.
          </p>
        </div>
        <button className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white">
          New Schedule
        </button>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-[#e7ece8] bg-white p-4">
          <div className="grid grid-cols-7 gap-3">
            {days.map((item) => (
              <div
                key={item.day}
                className={`rounded-2xl border px-3 py-4 text-center ${
                  item.active
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-[#edf1ee] bg-[#fbfcfb]"
                }`}
              >
                <div className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
                  {item.day}
                </div>
                <div className="mt-3 text-2xl font-bold text-slate-700">{item.date}</div>
                <div className="mt-2 text-xs text-emerald-500">{item.events} event(s)</div>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-3">
            {weekMeetings.slice(0, 4).map((meeting) => (
              <div
                key={meeting.id}
                className="flex items-center justify-between rounded-2xl border border-[#edf1ee] px-4 py-3"
              >
                <div>
                  <div className="font-semibold text-slate-700">{meeting.name}</div>
                  <div className="mt-1 text-sm text-slate-500">
                    {formatDate(meeting.date)} | {formatTime(meeting.startTime)} -{" "}
                    {formatTime(meeting.endTime)}
                  </div>
                </div>
                <span
                  className={`text-sm font-semibold ${getStatusTextClass(meeting.status)}`}
                >
                  {meeting.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <SummaryCard
            label="Today Meetings"
            value={todayMeetings.length}
            tone="border-emerald-100 bg-emerald-50/60"
          />
          <SummaryCard
            label="This Week"
            value={weekMeetings.length}
            tone="border-sky-100 bg-sky-50/60"
          />
          <div className="rounded-2xl border border-[#e7ece8] bg-white p-4">
            <div className="text-sm font-semibold text-slate-700">Today Agenda</div>
            <div className="mt-4 space-y-3">
              {todayMeetings.map((meeting) => (
                <div key={meeting.id} className="rounded-xl bg-[#fbfcfb] px-3 py-3">
                  <div className="font-medium text-slate-700">{meeting.name}</div>
                  <div className="mt-1 text-xs text-slate-500">
                    {meeting.meetingType} | {meeting.notification}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReportsPage({ meetings }) {
  const completed = meetings.filter((meeting) => meeting.status === "Completed");
  const running = meetings.filter((meeting) => meeting.status === "Running");
  const upcoming = meetings.filter((meeting) => meeting.status === "Coming-Up");

  return (
    <section className="pt-5">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-700">Reports & Lists</h2>
        <p className="mt-1 text-sm text-slate-500">
          Quick summary panels for status tracking and meeting owners.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard
          label="Completed"
          value={completed.length}
          tone="border-emerald-100 bg-emerald-50/60"
        />
        <SummaryCard
          label="Running"
          value={running.length}
          tone="border-amber-100 bg-amber-50/60"
        />
        <SummaryCard
          label="Coming Up"
          value={upcoming.length}
          tone="border-sky-100 bg-sky-50/60"
        />
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#e7ece8] bg-white p-4">
          <div className="mb-3 text-sm font-semibold text-slate-700">Minutes Taker Load</div>
          <div className="space-y-3">
            {meetings.slice(0, 6).map((meeting) => (
              <div key={meeting.id} className="flex items-center justify-between rounded-xl bg-[#fbfcfb] px-3 py-3">
                <div className="flex items-center gap-3">
                  <span className="inline-grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(135deg,#ffcf8b,#5fcf90)] text-xs font-extrabold text-white">
                    {getInitials(meeting.minutesTaker)}
                  </span>
                  <div>
                    <div className="font-medium text-slate-700">{meeting.minutesTaker}</div>
                    <div className="text-xs text-slate-500">{meeting.name}</div>
                  </div>
                </div>
                <span className={`text-sm font-semibold ${getStatusTextClass(meeting.status)}`}>
                  {meeting.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#e7ece8] bg-white p-4">
          <div className="mb-3 text-sm font-semibold text-slate-700">Upcoming Queue</div>
          <div className="space-y-3">
            {upcoming.map((meeting) => (
              <div key={meeting.id} className="rounded-xl border border-[#edf1ee] px-3 py-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-medium text-slate-700">{meeting.name}</div>
                  <span className="text-xs font-semibold text-sky-400">{meeting.notification}</span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {formatDate(meeting.date)} | {meeting.meetingType} | {meeting.minutesTaker}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MeetingFormModal({ formState, isEditing, onChange, onClose, onSave }) {
  return (
    <div className="fixed inset-0 grid place-items-center bg-slate-800/25 p-5">
      <section className="w-full max-w-4xl rounded-3xl border border-[#e7ece8] bg-white p-5 shadow-xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-500">
              Meeting Form
            </span>
            <h3 className="mt-1 text-xl font-semibold text-slate-700">
              {isEditing ? "Edit Meeting" : "Create Meeting"}
            </h3>
          </div>
          <button
            className="rounded-xl border border-[#e7ece8] px-4 py-2 text-sm text-slate-500"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <label className="grid gap-2 text-sm text-slate-500">
            <span>Meeting Name</span>
            <input
              className="rounded-xl border border-[#e7ece8] bg-[#fbfcfb] px-4 py-3 outline-none"
              name="name"
              value={formState.name}
              onChange={onChange}
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-500">
            <span>Status</span>
            <select
              className="rounded-xl border border-[#e7ece8] bg-[#fbfcfb] px-4 py-3 outline-none"
              name="status"
              value={formState.status}
              onChange={onChange}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm text-slate-500">
            <span>Minutes Taker</span>
            <input
              className="rounded-xl border border-[#e7ece8] bg-[#fbfcfb] px-4 py-3 outline-none"
              name="minutesTaker"
              value={formState.minutesTaker}
              onChange={onChange}
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-500 md:col-span-3">
            <span>Purpose</span>
            <textarea
              className="rounded-xl border border-[#e7ece8] bg-[#fbfcfb] px-4 py-3 outline-none"
              name="purpose"
              value={formState.purpose}
              onChange={onChange}
              rows="3"
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-500">
            <span>Date</span>
            <input
              className="rounded-xl border border-[#e7ece8] bg-[#fbfcfb] px-4 py-3 outline-none"
              type="date"
              name="date"
              value={formState.date}
              onChange={onChange}
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-500">
            <span>Start Time</span>
            <input
              className="rounded-xl border border-[#e7ece8] bg-[#fbfcfb] px-4 py-3 outline-none"
              type="time"
              name="startTime"
              value={formState.startTime}
              onChange={onChange}
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-500">
            <span>End Time</span>
            <input
              className="rounded-xl border border-[#e7ece8] bg-[#fbfcfb] px-4 py-3 outline-none"
              type="time"
              name="endTime"
              value={formState.endTime}
              onChange={onChange}
            />
          </label>
          <label className="grid gap-2 text-sm text-slate-500">
            <span>Meeting Type</span>
            <select
              className="rounded-xl border border-[#e7ece8] bg-[#fbfcfb] px-4 py-3 outline-none"
              name="meetingType"
              value={formState.meetingType}
              onChange={onChange}
            >
              {meetingTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm text-slate-500">
            <span>Notification</span>
            <select
              className="rounded-xl border border-[#e7ece8] bg-[#fbfcfb] px-4 py-3 outline-none"
              name="notification"
              value={formState.notification}
              onChange={onChange}
            >
              {notificationOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex justify-end gap-3">
          <button
            className="rounded-xl border border-[#e7ece8] px-4 py-2 text-sm text-slate-500"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white"
            onClick={onSave}
          >
            {isEditing ? "Save Changes" : "Create Meeting"}
          </button>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [meetings, setMeetings] = useState(initialMeetings);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activePage, setActivePage] = useState("meetings");
  const [openSections, setOpenSections] = useState({
    "Past Dates": true,
    Today: true,
    "This Week": false,
  });
  const [rangeStart, setRangeStart] = useState("2026-03-19");
  const [rangeEnd, setRangeEnd] = useState("2026-03-29");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState(defaultFormState);

  const filteredMeetings = useMemo(
    () =>
      meetings.filter((meeting) => {
        const matchesSearch =
          meeting.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          meeting.purpose.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus =
          statusFilter === "All" ? true : meeting.status === statusFilter;
        const matchesRange =
          (!rangeStart || meeting.date >= rangeStart) &&
          (!rangeEnd || meeting.date <= rangeEnd);

        return matchesSearch && matchesStatus && matchesRange;
      }),
    [meetings, searchTerm, statusFilter, rangeStart, rangeEnd]
  );

  const groupedMeetings = useMemo(() => {
    const grouped = {
      "Past Dates": [],
      Today: [],
      "This Week": [],
    };

    filteredMeetings.forEach((meeting) => {
      const section = getSection(meeting.date);
      if (grouped[section]) grouped[section].push(meeting);
    });

    return grouped;
  }, [filteredMeetings]);

  function openCreateModal() {
    setEditingId(null);
    setFormState(defaultFormState);
    setIsModalOpen(true);
  }

  function openEditModal(meeting) {
    setEditingId(meeting.id);
    setFormState(meeting);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingId(null);
    setFormState(defaultFormState);
  }

  function handleFormChange(event) {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  }

  function handleSave() {
    if (!formState.name.trim() || !formState.purpose.trim() || !formState.minutesTaker.trim()) {
      return;
    }

    if (editingId) {
      setMeetings((current) =>
        current.map((meeting) =>
          meeting.id === editingId ? { ...formState, id: editingId } : meeting
        )
      );
    } else {
      setMeetings((current) => [{ ...formState, id: Date.now() }, ...current]);
    }

    closeModal();
  }

  function handleDelete(id) {
    setMeetings((current) => current.filter((meeting) => meeting.id !== id));
  }

  function handlePrimaryAction(id) {
    setMeetings((current) =>
      current.map((meeting) => {
        if (meeting.id !== id) return meeting;
        if (meeting.status === "Coming-Up") {
          return { ...meeting, notification: "Accepted" };
        }
        if (meeting.status === "Running") {
          return { ...meeting, notification: "Joined" };
        }
        return meeting;
      })
    );
  }

  function toggleSection(section) {
    setOpenSections((current) => ({
      ...current,
      [section]: !current[section],
    }));
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#fbfcfb_0%,#f4f8f5_100%)] font-[Manrope] text-slate-700">
      <div className="grid min-h-screen md:grid-cols-[82px_1fr]">
        <Sidebar activePage={activePage} onPageChange={setActivePage} />

        <main className="flex min-h-screen flex-col px-4 py-4 pb-28 md:px-6 md:py-[18px] md:pb-32">
          <TopBar
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            onSearchChange={setSearchTerm}
            onStatusChange={setStatusFilter}
            onRangeStartChange={setRangeStart}
            onRangeEndChange={setRangeEnd}
            onAddClick={openCreateModal}
          />

          {activePage === "meetings"
            ? sectionOrder.map((section) => (
                <MeetingSection
                  key={section}
                  title={section}
                  meetings={groupedMeetings[section]}
                  isOpen={openSections[section]}
                  onToggle={() => toggleSection(section)}
                  onPrimaryAction={handlePrimaryAction}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                  onAddClick={openCreateModal}
                />
              ))
            : null}

          {activePage === "calendar" ? <CalendarPage meetings={filteredMeetings} /> : null}
          {activePage === "reports" ? <ReportsPage meetings={filteredMeetings} /> : null}

          <footer className="fixed bottom-0 left-0 right-0 z-20 flex items-end justify-between gap-4 border-t border-[#e7ece8] bg-[linear-gradient(180deg,rgba(251,252,251,0.94)_0%,rgba(244,248,245,0.98)_100%)] px-4 py-4 backdrop-blur md:left-[82px] md:px-6">
            <div className="flex items-end gap-2">
              <span className="text-[48px] font-extrabold italic leading-none text-emerald-500">
                G
              </span>
              <div className="pb-1">
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-slate-600">
                  Solve
                </div>
                <div className="text-[11px] text-slate-400">v.01</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald-500">
                  User
                </div>
                <div className="text-sm font-semibold text-slate-700">Janet James</div>
              </div>
              <span className="inline-grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(135deg,#ffc887,#5fdd8e)] text-xs font-extrabold text-white">
                JJ
              </span>
            </div>
          </footer>
        </main>
      </div>

      {isModalOpen ? (
        <MeetingFormModal
          formState={formState}
          isEditing={Boolean(editingId)}
          onChange={handleFormChange}
          onClose={closeModal}
          onSave={handleSave}
        />
      ) : null}
    </div>
  );
}

export default App;

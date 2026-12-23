import { NextRequest, NextResponse } from "next/server";

export interface TimelineStep {
  title: string;
  date: string;
  status: "completed" | "current" | "pending";
  note: string;
}

export interface StatusRecord {
  agreementNumber: string;
  clientName: string;
  destination: string;
  pathway: string;
  currentStatus: string;
  lastUpdated: string;
  steps: TimelineStep[];
  source: "google-sheets" | "demo";
}

function normalizeAgreement(value: string): string {
  return value.trim().toUpperCase().replace(/\s+/g, "");
}

function normalizeDob(value: string): string {
  const raw = value.trim();
  if (!raw) return "";
  // ISO YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  // DD/MM/YYYY or DD-MM-YYYY
  const dmy = /^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/.exec(raw);
  if (dmy) {
    return `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
  }
  // YYYY/MM/DD
  const ymd = /^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/.exec(raw);
  if (ymd) {
    return `${ymd[1]}-${ymd[2].padStart(2, "0")}-${ymd[3].padStart(2, "0")}`;
  }
  return raw.toLowerCase();
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function parseCsv(text: string): Record<string, string>[] {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]).map((h) =>
    h.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "")
  );

  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    const row: Record<string, string> = {};
    headers.forEach((header, idx) => {
      row[header] = values[idx] ?? "";
    });
    return row;
  });
}

function parseStepStatus(raw: string): "completed" | "current" | "pending" {
  const s = raw.trim().toLowerCase();
  if (s === "completed" || s === "complete" || s === "done" || s === "approved") {
    return "completed";
  }
  if (
    s === "current" ||
    s === "in progress" ||
    s === "in_progress" ||
    s === "active" ||
    s === "processing"
  ) {
    return "current";
  }
  return "pending";
}

function rowToRecord(row: Record<string, string>): StatusRecord {
  const steps: TimelineStep[] = [];
  for (let i = 1; i <= 6; i++) {
    const title = row[`step${i}_title`] || "";
    if (!title) continue;
    steps.push({
      title,
      date: row[`step${i}_date`] || "Pending",
      status: parseStepStatus(row[`step${i}_status`] || "pending"),
      note: row[`step${i}_note`] || "",
    });
  }

  return {
    agreementNumber: row.agreement_number || "",
    clientName: row.client_name || "Applicant",
    destination: row.destination || "Europe",
    pathway: row.pathway || "Migration Pathway",
    currentStatus: row.current_status || "In Review",
    lastUpdated: row.last_updated || "",
    steps,
    source: "google-sheets",
  };
}

const DEMO_RECORD: StatusRecord = {
  agreementNumber: "EV-2026-001",
  clientName: "Demo Applicant (Sample Preview)",
  destination: "Poland",
  pathway: "Employer-Backed Work Permit & D-Visa",
  currentStatus: "Work Permit In Processing",
  lastUpdated: "2026-12-21",
  source: "demo",
  steps: [
    {
      title: "Agreement Signed & File Opened",
      date: "2026-11-04",
      status: "completed",
      note: "Consultancy scope confirmed and case file registered.",
    },
    {
      title: "Profile & Document Verification",
      date: "2026-11-12",
      status: "completed",
      note: "Experience letters, attestations, and checklist reviewed.",
    },
    {
      title: "Employer Work Permit Submission",
      date: "2026-12-02",
      status: "current",
      note: "Submitted to regional labour authority; awaiting official decision.",
    },
    {
      title: "National D-Visa Filing & Appointment",
      date: "Pending",
      status: "pending",
      note: "Begins after work permit issuance.",
    },
    {
      title: "Decision & Pre-Departure Briefing",
      date: "Pending",
      status: "pending",
      note: "Final travel and post-arrival registration checklist.",
    },
  ],
};

export async function POST(req: NextRequest) {
  let body: { agreementNumber?: string; dateOfBirth?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const agreementInput = normalizeAgreement(body.agreementNumber || "");
  const dobInput = normalizeDob(body.dateOfBirth || "");

  if (!agreementInput || !dobInput) {
    return NextResponse.json(
      { error: "Please enter both your Agreement Number and Date of Birth." },
      { status: 400 }
    );
  }

  const sheetUrl = process.env.GOOGLE_SHEETS_CSV_URL?.trim();

  if (!sheetUrl) {
    // Allow previewing the tracker UI using the clearly labeled demo record
    if (agreementInput === "EV-2026-001" && dobInput === "1995-05-15") {
      return NextResponse.json({ ok: true, record: DEMO_RECORD });
    }
    return NextResponse.json(
      {
        error:
          "No live application record matched those details. Try the sample preview (EV-2026-001 / 1995-05-15) or connect your Google Sheet CSV URL to enable live lookups.",
      },
      { status: 404 }
    );
  }

  try {
    const res = await fetch(sheetUrl, {
      cache: "no-store",
      headers: { Accept: "text/csv,text/plain,*/*" },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Unable to reach the live status sheet right now. Please try again shortly." },
        { status: 502 }
      );
    }

    const csvText = await res.text();
    const rows = parseCsv(csvText);

    const match = rows.find((row) => {
      const rowAgreement = normalizeAgreement(row.agreement_number || "");
      const rowDob = normalizeDob(row.dob || row.date_of_birth || "");
      return rowAgreement === agreementInput && rowDob === dobInput;
    });

    if (!match) {
      return NextResponse.json(
        {
          error:
            "We could not find an application matching that Agreement Number and Date of Birth. Please check both entries and try again.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record: rowToRecord(match) });
  } catch {
    return NextResponse.json(
      { error: "An error occurred while checking application status. Please try again later." },
      { status: 500 }
    );
  }
}

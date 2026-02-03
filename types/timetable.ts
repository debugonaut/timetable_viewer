export interface TimetableIndex {
  branches: Branch[];
  divisions: string[];
  batches: string[];
}

export interface Branch {
  id: string;
  name: string;
  semesters: Semester[];
}

export interface Semester {
  id: string;
  name: string;
}

export interface Lecture {
  startTime: string; // "08:30"
  endTime: string;   // "09:30"
  subject: string;   // "ADS"
  type: "Theory" | "Practical" | "Break";
  room?: string;     // "H302"
  teacher?: string;  // "NSG"
  batch?: string;    // "A1" (Only for practicals)
}

export interface DaySchedule {
  [division: string]: Lecture[]; // "A": [Lecture, Lecture...]
}

export interface FullTimetable {
  meta: {
    branch: string;
    semester: string;
    version: string;
  };
  schedule: {
    [day: string]: DaySchedule; // "Monday": { "A": [...] }
  };
}

export interface Course {
  serialNo: number;
  university: string;
  programName: string;
  campus: string;
  duration: string;
  openIntakes: string;
  intakeYear: string;
  entryRequirements: string;
  ieltsScore: number;
  ieltsNoBandLessThan: number;
  pteScore: number | null;
  pteNoBandLessThan: number | null;
  yearlyTuitionFees: string;
  // Additional fields for all countries
  country: string;
  studyLevel: string;
  toeflScore?: number;
  applicationDeadline?: string;
  // Optional fields for specific countries
  duolingo?: number;
  gmatScore?: number;
  greScore?: number;
  workExperience?: string;
  scholarships?: string[];
}

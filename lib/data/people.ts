export interface ClubPerson {
  id: string;
  name: string;
  role: string;
  department?: string;
}

// Add only current Codeware/YCCE people after their details are confirmed.
export const CORE_TEAM: ClubPerson[] = [];
export const LEADERSHIP: ClubPerson[] = [];

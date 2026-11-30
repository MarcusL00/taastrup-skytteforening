// Opdigtede medlemmer til demo. Rigtige medlemsdata hører hjemme i en database med adgang kun for bestyrelsen.
export type Member = {
  id: string;
  name: string;
  type: "Senior" | "Junior";
  paid: boolean;
  shootingLeader: boolean;
  approvals: string;
};

export const members: Member[] = [
  { id: "m1", name: "Anders Holm", type: "Senior", paid: true, shootingLeader: true, approvals: "Grovpistol" },
  { id: "m2", name: "Bente Lund", type: "Senior", paid: true, shootingLeader: true, approvals: "Grovriffel, 200 m" },
  { id: "m3", name: "Jonas Krogh", type: "Junior", paid: true, shootingLeader: false, approvals: "" },
  { id: "m4", name: "Mette Dahl", type: "Senior", paid: false, shootingLeader: true, approvals: "Grovpistol" },
  { id: "m5", name: "Ole Friis", type: "Senior", paid: true, shootingLeader: false, approvals: "" },
  { id: "m6", name: "Sara Brandt", type: "Junior", paid: true, shootingLeader: false, approvals: "" },
  { id: "m7", name: "Henrik Bach", type: "Senior", paid: false, shootingLeader: true, approvals: "Grovriffel" },
  { id: "m8", name: "Lise Juhl", type: "Senior", paid: true, shootingLeader: true, approvals: "Grovpistol, grovriffel" },
];

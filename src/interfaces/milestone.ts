import React from "react";

export type MilestoneKey =
  "ctw" | "multiplan" | "multiplan_jr" | "pepsico" | "neurogram";

export interface MilestoneConfig {
  id: number;
  key: MilestoneKey;
  startDate: string;
  endDate?: string;
  itemCount: number;
}

export interface MilestoneType {
  id: number;
  title: string;
  startDate: string;
  endDate: string | null;
  description: React.ReactNode;
  company: string;
}

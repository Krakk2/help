/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FuelStat {
  type: string;
  increase: string;
  impact: string;
  description: string;
}

export interface MobilizationMeasure {
  direction: string;
  measures: string;
  strategicValue: string;
}

export interface Scenario {
  id: string;
  name: string;
  probability: number;
  mechanism: string;
  consequences: string;
  details: string;
  color: string;
}

export interface Source {
  id: number;
  title: string;
  url: string;
}

export interface Incentive {
  party: string;
  peaceFactors: string[];
  escalationFactors: string[];
}

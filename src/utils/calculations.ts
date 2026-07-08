export type FuelType = 'hvo' | 'diesel';

export interface CalculationInput {
  tankCapacity: number;       // C - litri totali serbatoio
  fillPercentage: number;     // P - percentuale di riempimento (0-1)
  hvoCurrent: number;         // HVO_att - % HVO attuale nel residuo (0-1)
  hvoDesired: number;         // HVO_des - % HVO desiderata a fine pieno (0-1)
}

export interface FuelOption {
  label: string;
  achievable: boolean;
  litersToAdd: number;
  hvoToAdd: number;
  dieselToAdd: number;
  infoMessage?: string;
  achievableMinHvo?: number;
  achievableMaxHvo?: number;
  final: {
    hvo: number;
    diesel: number;
    total: number;
    hvoPercentage: number;
  };
}

export interface CalculationResult {
  /** Situazione attuale nel serbatoio */
  currentInTank: {
    hvo: number;
    diesel: number;
    total: number;
  };
  /** Spazio libero nel serbatoio */
  availableSpace: number;
  /** Opzione: Pompe separate HVO puro + Diesel puro */
  separatePumps: FuelOption;
}

/**
 * Calcola i litri di HVO puro e Diesel puro da erogare per riempire
 * completamente il serbatoio alla concentrazione HVO desiderata,
 * tenendo conto del carburante residuo già presente.
 *
 * FORMULE (riempimento completo del serbatoio):
 *   Litri_attuali       = C × P
 *   Spazio_libero       = C - Litri_attuali
 *   HVO_contenuto_ora   = Litri_attuali × HVO_att
 *   HVO_target_finale   = C × HVO_des
 *   ---------------------------------------------------------
 *   Litri_HVO_erogare   = HVO_target_finale - HVO_contenuto_ora
 *   Litri_Diesel_erogare = Spazio_libero - Litri_HVO_erogare
 *   ---------------------------------------------------------
 *   Verifica: 0 ≤ Litri_HVO_erogare ≤ Spazio_libero
 *   Se Litri_HVO_erogare < 0: HVO_des non raggiungibile per eccesso HVO residuo
 *   Se Litri_HVO_erogare > Spazio_libero: HVO_des non raggiungibile per difetto HVO
 */
export function calculateHVO(input: CalculationInput): CalculationResult | null {
  const { tankCapacity, fillPercentage, hvoCurrent, hvoDesired } = input;

  // Validazioni base
  if (tankCapacity <= 0) return null;
  if (fillPercentage < 0 || fillPercentage > 1) return null;
  if (hvoCurrent < 0 || hvoCurrent > 1) return null;
  if (hvoDesired < 0 || hvoDesired > 1) return null;

  // 1. Dati di base
  const currentLitres = tankCapacity * fillPercentage;
  const availableSpace = tankCapacity - currentLitres;
  const hvoInTankNow = currentLitres * hvoCurrent;
  const dieselInTankNow = currentLitres * (1 - hvoCurrent);

  // 2. OPZIONE 1: Pompe separate (HVO puro + Diesel puro)
  const separatePumps = calculateSeparatePumps(
    tankCapacity, currentLitres, availableSpace, hvoInTankNow, dieselInTankNow, hvoCurrent, hvoDesired
  );

  return {
    currentInTank: {
      hvo: round3(hvoInTankNow),
      diesel: round3(dieselInTankNow),
      total: round3(currentLitres),
    },
    availableSpace: round3(availableSpace),
    separatePumps,
  };
}

/**
 * Opzione 1: Pompe separate (HVO puro + Diesel puro)
 * Si riempie COMPLETAMENTE il serbatoio.
 *
 * Bilanciamento di massa:
 * - Litri_HVO_da_aggiungere = HVO_target_finale - HVO_contenuto_ora
 * - Se Litri_HVO_da_aggiungere ≤ 0: solo Diesel (0 HVO)
 * - Se Litri_HVO_da_aggiungere ≥ Spazio_libero: solo HVO puro
 * - Altrimenti: mix calibrato
 */
function calculateSeparatePumps(
  tankCapacity: number,
  currentLitres: number,
  availableSpace: number,
  hvoInTankNow: number,
  dieselInTankNow: number,
  hvoCurrent: number,
  hvoDesired: number,
): FuelOption {
  // HVO target a fine pieno
  const hvoTargetTotal = tankCapacity * hvoDesired;
  // Quanto HVO va aggiunto (può essere negativo)
  const hvoNeeded = hvoTargetTotal - hvoInTankNow;

  // Calcola HVO min e max raggiungibili con Opzione 1
  const maxHvoAchievable = (hvoInTankNow + availableSpace) / tankCapacity; // se aggiungo solo HVO
  const minHvoAchievable = hvoInTankNow / tankCapacity; // se aggiungo solo Diesel (0% HVO)

  // CASO 1: hvoNeeded ≤ 0 → il residuo ha già troppo HVO, aggiungo solo Diesel
  if (hvoNeeded <= 0) {
    const finalHVO = hvoInTankNow;
    const finalDiesel = dieselInTankNow + availableSpace;
    const finalTotal = tankCapacity;

    return {
      label: 'HVO puro + Diesel',
      achievable: true,
      litersToAdd: round3(availableSpace),
      hvoToAdd: 0,
      dieselToAdd: round3(availableSpace),
      infoMessage: `HVO target (${percent(hvoDesired)}) non raggiungibile. Il residuo ha già ${percent(hvoCurrent)} di HVO. Aggiungi solo Diesel puro per diluire.`,
      achievableMinHvo: round1p(minHvoAchievable),
      achievableMaxHvo: round1p(maxHvoAchievable),
      final: {
        hvo: round3(finalHVO),
        diesel: round3(finalDiesel),
        total: round3(finalTotal),
        hvoPercentage: round1p(finalHVO / finalTotal),
      },
    };
  }

  // CASO 2: hvoNeeded ≥ availableSpace → target troppo alto, aggiungo solo HVO
  if (hvoNeeded >= availableSpace) {
    const finalHVO = hvoInTankNow + availableSpace;
    const finalDiesel = dieselInTankNow;
    const finalTotal = tankCapacity;

    return {
      label: 'HVO puro + Diesel',
      achievable: true,
      litersToAdd: round3(availableSpace),
      hvoToAdd: round3(availableSpace),
      dieselToAdd: 0,
      infoMessage: `HVO target (${percent(hvoDesired)}) non raggiungibile. Spazio insufficiente.`,
      achievableMinHvo: round1p(minHvoAchievable),
      achievableMaxHvo: round1p(maxHvoAchievable),
      final: {
        hvo: round3(finalHVO),
        diesel: round3(finalDiesel),
        total: round3(finalTotal),
        hvoPercentage: round1p(finalHVO / finalTotal),
      },
    };
  }

  // CASO 3: target raggiungibile → mix calibrato
  const hvoToAdd = hvoNeeded;
  const dieselToAdd = availableSpace - hvoNeeded;
  const finalHVO = hvoInTankNow + hvoToAdd;
  const finalDiesel = dieselInTankNow + dieselToAdd;
  const finalTotal = tankCapacity;

  return {
    label: 'HVO puro + Diesel',
    achievable: true,
    litersToAdd: round3(hvoToAdd + dieselToAdd),
    hvoToAdd: round3(hvoToAdd),
    dieselToAdd: round3(dieselToAdd),
    achievableMinHvo: round1p(minHvoAchievable),
    achievableMaxHvo: round1p(maxHvoAchievable),
    final: {
      hvo: round3(finalHVO),
      diesel: round3(finalDiesel),
      total: round3(finalTotal),
      hvoPercentage: round1p(finalHVO / finalTotal),
    },
  };
}

/**
 * Converte le tacche in percentuale di riempimento
 */
export function notchesToPercentage(filledNotches: number, totalNotches: number): number {
  if (totalNotches <= 0) return 0;
  return Math.min(filledNotches / totalNotches, 1);
}

// Utility functions
// Precisione a 1 millimetro (0.001 L)
function round3(n: number): number {
  return Math.round(n * 1000) / 1000;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function round1p(n: number): number {
  return Math.round(n * 1000) / 10;
}

function percent(n: number): string {
  return `${round1p(n)}%`;
}
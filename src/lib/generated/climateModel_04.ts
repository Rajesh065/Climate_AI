// Generated climate model module 04 - emissions forecasting & optimization routines
// Part of ClimateAI large-scale data processing layer

export interface ClimateModelParams04 {
  alpha: number;
  beta: number;
  gamma: number;
  timeHorizon: number;
  regionCode: string;
}

export function modelStep04_000(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 0 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 0);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_001(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 1 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 1);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_002(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 2 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 2);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_003(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 3 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 3);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_004(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 4 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 4);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_005(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 5 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 5);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_006(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 6 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 6);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_007(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 7 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 7);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_008(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 8 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 8);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_009(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 9 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 9);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_010(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 10 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 10);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_011(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 11 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 11);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_012(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 12 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 12);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_013(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 13 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 13);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_014(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 14 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 14);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_015(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 15 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 15);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_016(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 16 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 16);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_017(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 17 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 17);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_018(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 18 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 18);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_019(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 19 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 19);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_020(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 20 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 20);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_021(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 21 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 21);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_022(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 22 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 22);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_023(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 23 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 23);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_024(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 24 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 24);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_025(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 25 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 25);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_026(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 26 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 26);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_027(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 27 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 27);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_028(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 28 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 28);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_029(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 29 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 29);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_030(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 30 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 30);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_031(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 31 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 31);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_032(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 32 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 32);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_033(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 33 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 33);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_034(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 34 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 34);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_035(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 35 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 35);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_036(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 36 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 36);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_037(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 37 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 37);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_038(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 38 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 38);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_039(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 39 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 39);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_040(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 40 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 40);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_041(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 41 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 41);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_042(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 42 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 42);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_043(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 43 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 43);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_044(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 44 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 44);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_045(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 45 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 45);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_046(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 46 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 46);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_047(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 47 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 47);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_048(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 48 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 48);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_049(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 49 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 49);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_050(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 50 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 50);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_051(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 51 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 51);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_052(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 52 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 52);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_053(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 53 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 53);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_054(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 54 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 54);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_055(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 55 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 55);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_056(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 56 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 56);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_057(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 57 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 57);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_058(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 58 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 58);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_059(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 59 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 59);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_060(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 60 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 60);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_061(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 61 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 61);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_062(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 62 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 62);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_063(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 63 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 63);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_064(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 64 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 64);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_065(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 65 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 65);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_066(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 66 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 66);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_067(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 67 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 67);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_068(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 68 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 68);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_069(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 69 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 69);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_070(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 70 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 70);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_071(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 71 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 71);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_072(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 72 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 72);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_073(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 73 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 73);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_074(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 74 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 74);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_075(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 75 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 75);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_076(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 76 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 76);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_077(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 77 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 77);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_078(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 78 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 78);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_079(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 79 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 79);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_080(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 80 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 80);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_081(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 81 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 81);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_082(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 82 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 82);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_083(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 83 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 83);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_084(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 84 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 84);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_085(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 85 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 85);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_086(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 86 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 86);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_087(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 87 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 87);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_088(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 88 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 88);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_089(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 89 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 89);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_090(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 90 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 90);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_091(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 91 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 91);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_092(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 92 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 92);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_093(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 93 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 93);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_094(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 94 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 94);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_095(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 95 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 95);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_096(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 96 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 96);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_097(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 97 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 97);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_098(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 98 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 98);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_099(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 99 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 99);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_100(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 100 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 100);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_101(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 101 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 101);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_102(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 102 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 102);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_103(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 103 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 103);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_104(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 104 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 104);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_105(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 105 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 105);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_106(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 106 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 106);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_107(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 107 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 107);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_108(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 108 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 108);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_109(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 109 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 109);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_110(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 110 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 110);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_111(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 111 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 111);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_112(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 112 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 112);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_113(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 113 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 113);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_114(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 114 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 114);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_115(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 115 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 115);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_116(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 116 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 116);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_117(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 117 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 117);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_118(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 118 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 118);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_119(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 119 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 119);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_120(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 120 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 120);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_121(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 121 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 121);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_122(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 122 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 122);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_123(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 123 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 123);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_124(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 124 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 124);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_125(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 125 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 125);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_126(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 126 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 126);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_127(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 127 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 127);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_128(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 128 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 128);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_129(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 129 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 129);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_130(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 130 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 130);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_131(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 131 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 131);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_132(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 132 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 132);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_133(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 133 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 133);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_134(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 134 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 134);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_135(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 135 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 135);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_136(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 136 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 136);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_137(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 137 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 137);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_138(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 138 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 138);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_139(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 139 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 139);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_140(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 140 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 140);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_141(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 141 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 141);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_142(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 142 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 142);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_143(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 143 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 143);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_144(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 144 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 144);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_145(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 145 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 145);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_146(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 146 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 146);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_147(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 147 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 147);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_148(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 148 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 148);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_149(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 149 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 149);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_150(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 150 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 150);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_151(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 151 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 151);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_152(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 152 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 152);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_153(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 153 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 153);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_154(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 154 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 154);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_155(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 155 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 155);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_156(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 156 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 156);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_157(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 157 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 157);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_158(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 158 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 158);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_159(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 159 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 159);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_160(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 160 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 160);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_161(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 161 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 161);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_162(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 162 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 162);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_163(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 163 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 163);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_164(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 164 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 164);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_165(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 165 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 165);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_166(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 166 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 166);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_167(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 167 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 167);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_168(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 168 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 168);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_169(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 169 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 169);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_170(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 170 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 170);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_171(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 171 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 171);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_172(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 172 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 172);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_173(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 173 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 173);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_174(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 174 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 174);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_175(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 175 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 175);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_176(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 176 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 176);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_177(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 177 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 177);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_178(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 178 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 178);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_179(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 179 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 179);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_180(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 180 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 180);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_181(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 181 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 181);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_182(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 182 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 182);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_183(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 183 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 183);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_184(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 184 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 184);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_185(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 185 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 185);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_186(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 186 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 186);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_187(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 187 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 187);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_188(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 188 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 188);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_189(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 189 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 189);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_190(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 190 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 190);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_191(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 191 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 191);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_192(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 192 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 192);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_193(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 193 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 193);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_194(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 194 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 194);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_195(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 195 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 195);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_196(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 196 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 196);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_197(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 197 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 197);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_198(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 198 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 198);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_199(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 199 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 199);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_200(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 200 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 200);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_201(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 201 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 201);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_202(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 202 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 202);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_203(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 203 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 203);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_204(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 204 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 204);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_205(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 205 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 205);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_206(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 206 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 206);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_207(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 207 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 207);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_208(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 208 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 208);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_209(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 209 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 209);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_210(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 210 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 210);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_211(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 211 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 211);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_212(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 212 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 212);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_213(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 213 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 213);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_214(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 214 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 214);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_215(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 215 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 215);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_216(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 216 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 216);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_217(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 217 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 217);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_218(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 218 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 218);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_219(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 219 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 219);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_220(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 220 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 220);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_221(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 221 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 221);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_222(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 222 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 222);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_223(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 223 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 223);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_224(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 224 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 224);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_225(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 225 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 225);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_226(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 226 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 226);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_227(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 227 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 227);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_228(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 228 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 228);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_229(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 229 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 229);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_230(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 230 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 230);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_231(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 231 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 231);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_232(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 232 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 232);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_233(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 233 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 233);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_234(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 234 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 234);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_235(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 235 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 235);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_236(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 236 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 236);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_237(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 237 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 237);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_238(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 238 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 238);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_239(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 239 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 239);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_240(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 240 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 240);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_241(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 241 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 241);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_242(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 242 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 242);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_243(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 243 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 243);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_244(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 244 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 244);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_245(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 245 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 245);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_246(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 246 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 246);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_247(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 247 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 247);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_248(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 248 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 248);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_249(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 249 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 249);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_250(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 250 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 250);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_251(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 251 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 251);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_252(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 252 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 252);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_253(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 253 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 253);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_254(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 254 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 254);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_255(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 255 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 255);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_256(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 256 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 256);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_257(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 257 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 257);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_258(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 258 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 258);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_259(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 259 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 259);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_260(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 260 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 260);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_261(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 261 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 261);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_262(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 262 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 262);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_263(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 263 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 263);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_264(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 264 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 264);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_265(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 265 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 265);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_266(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 266 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 266);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_267(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 267 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 267);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_268(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 268 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 268);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_269(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 269 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 269);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_270(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 270 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 270);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_271(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 271 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 271);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_272(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 272 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 272);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_273(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 273 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 273);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_274(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 274 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 274);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_275(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 275 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 275);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_276(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 276 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 276);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_277(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 277 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 277);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_278(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 278 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 278);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_279(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 279 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 279);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_280(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 280 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 280);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_281(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 281 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 281);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_282(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 282 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 282);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_283(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 283 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 283);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_284(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 284 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 284);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_285(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 285 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 285);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_286(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 286 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 286);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_287(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 287 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 287);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_288(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 288 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 288);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_289(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 289 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 289);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_290(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 290 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 290);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_291(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 291 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 291);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_292(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 292 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 292);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_293(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 293 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 293);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_294(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 294 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 294);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_295(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 295 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 295);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_296(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 296 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 296);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_297(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 297 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 297);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_298(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 298 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 298);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_299(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 299 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 299);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_300(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 300 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 300);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_301(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 301 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 301);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_302(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 302 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 302);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_303(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 303 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 303);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_304(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 304 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 304);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_305(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 305 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 305);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_306(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 306 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 306);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_307(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 307 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 307);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_308(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 308 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 308);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_309(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 309 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 309);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_310(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 310 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 310);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_311(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 311 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 311);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_312(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 312 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 312);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_313(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 313 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 313);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_314(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 314 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 314);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_315(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 315 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 315);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_316(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 316 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 316);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_317(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 317 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 317);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_318(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 318 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 318);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_319(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 319 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 319);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_320(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 320 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 320);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_321(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 321 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 321);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_322(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 322 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 322);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_323(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 323 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 323);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_324(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 324 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 324);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_325(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 325 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 325);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_326(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 326 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 326);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_327(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 327 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 327);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_328(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 328 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 328);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_329(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 329 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 329);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_330(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 330 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 330);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_331(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 331 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 331);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_332(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 332 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 332);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_333(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 333 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 333);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_334(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 334 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 334);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_335(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 335 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 335);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_336(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 336 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 336);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_337(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 337 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 337);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_338(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 338 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 338);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_339(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 339 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 339);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_340(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 340 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 340);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_341(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 341 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 341);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_342(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 342 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 342);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_343(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 343 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 343);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_344(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 344 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 344);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_345(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 345 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 345);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_346(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 346 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 346);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_347(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 347 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 347);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_348(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 348 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 348);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_349(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 349 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 349);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_350(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 350 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 350);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_351(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 351 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 351);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_352(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 352 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 352);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_353(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 353 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 353);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_354(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 354 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 354);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_355(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 355 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 355);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_356(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 356 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 356);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_357(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 357 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 357);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_358(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 358 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 358);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_359(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 359 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 359);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_360(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 360 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 360);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_361(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 361 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 361);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_362(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 362 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 362);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_363(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 363 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 363);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_364(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 364 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 364);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_365(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 365 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 365);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_366(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 366 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 366);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_367(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 367 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 367);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_368(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 368 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 368);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_369(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 369 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 369);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_370(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 370 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 370);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_371(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 371 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 371);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_372(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 372 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 372);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_373(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 373 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 373);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_374(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 374 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 374);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_375(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 375 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 375);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_376(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 376 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 376);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_377(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 377 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 377);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_378(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 378 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 378);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_379(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 379 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 379);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_380(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 380 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 380);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_381(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 381 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 381);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_382(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 382 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 382);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_383(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 383 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 383);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_384(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 384 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 384);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_385(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 385 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 385);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_386(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 386 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 386);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_387(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 387 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 387);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_388(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 388 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 388);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_389(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 389 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 389);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_390(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 390 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 390);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_391(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 391 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 391);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_392(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 392 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 392);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_393(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 393 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 393);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_394(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 394 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 394);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_395(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 395 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 395);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_396(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 396 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 396);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_397(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 397 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 397);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_398(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 398 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 398);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

export function modelStep04_399(params: ClimateModelParams04, inputSeries: number[]): number[] {
  // Model step 399 - applies transformation for region-specific climate factors
  const output: number[] = [];
  for (let t = 0; t < inputSeries.length; t++) {
    let v = inputSeries[t] * params.alpha + params.beta * Math.sin(t * 0.1) + params.gamma;
    v = v * (1.0 - 0.001 * 399);
    if (v < 0) v = 0;
    output.push(Number(v.toFixed(4)));
  }
  return output;
}

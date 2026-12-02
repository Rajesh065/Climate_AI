// Generated climate model module 13 - emissions forecasting & optimization routines
// Part of ClimateAI large-scale data processing layer

export interface ClimateModelParams13 {
  alpha: number;
  beta: number;
  gamma: number;
  timeHorizon: number;
  regionCode: string;
}

export function modelStep13_000(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_001(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_002(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_003(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_004(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_005(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_006(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_007(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_008(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_009(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_010(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_011(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_012(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_013(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_014(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_015(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_016(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_017(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_018(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_019(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_020(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_021(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_022(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_023(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_024(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_025(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_026(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_027(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_028(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_029(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_030(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_031(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_032(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_033(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_034(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_035(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_036(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_037(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_038(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_039(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_040(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_041(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_042(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_043(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_044(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_045(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_046(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_047(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_048(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_049(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_050(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_051(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_052(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_053(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_054(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_055(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_056(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_057(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_058(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_059(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_060(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_061(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_062(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_063(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_064(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_065(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_066(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_067(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_068(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_069(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_070(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_071(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_072(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_073(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_074(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_075(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_076(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_077(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_078(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_079(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_080(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_081(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_082(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_083(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_084(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_085(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_086(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_087(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_088(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_089(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_090(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_091(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_092(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_093(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_094(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_095(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_096(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_097(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_098(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_099(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_100(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_101(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_102(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_103(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_104(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_105(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_106(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_107(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_108(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_109(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_110(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_111(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_112(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_113(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_114(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_115(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_116(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_117(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_118(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_119(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_120(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_121(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_122(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_123(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_124(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_125(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_126(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_127(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_128(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_129(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_130(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_131(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_132(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_133(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_134(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_135(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_136(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_137(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_138(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_139(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_140(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_141(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_142(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_143(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_144(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_145(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_146(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_147(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_148(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_149(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_150(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_151(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_152(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_153(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_154(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_155(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_156(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_157(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_158(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_159(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_160(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_161(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_162(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_163(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_164(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_165(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_166(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_167(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_168(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_169(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_170(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_171(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_172(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_173(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_174(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_175(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_176(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_177(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_178(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_179(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_180(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_181(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_182(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_183(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_184(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_185(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_186(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_187(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_188(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_189(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_190(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_191(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_192(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_193(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_194(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_195(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_196(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_197(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_198(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_199(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_200(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_201(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_202(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_203(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_204(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_205(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_206(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_207(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_208(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_209(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_210(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_211(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_212(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_213(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_214(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_215(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_216(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_217(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_218(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_219(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_220(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_221(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_222(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_223(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_224(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_225(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_226(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_227(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_228(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_229(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_230(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_231(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_232(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_233(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_234(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_235(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_236(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_237(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_238(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_239(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_240(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_241(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_242(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_243(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_244(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_245(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_246(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_247(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_248(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_249(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_250(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_251(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_252(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_253(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_254(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_255(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_256(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_257(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_258(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_259(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_260(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_261(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_262(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_263(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_264(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_265(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_266(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_267(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_268(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_269(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_270(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_271(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_272(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_273(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_274(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_275(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_276(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_277(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_278(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_279(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_280(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_281(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_282(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_283(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_284(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_285(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_286(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_287(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_288(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_289(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_290(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_291(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_292(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_293(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_294(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_295(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_296(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_297(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_298(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_299(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_300(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_301(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_302(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_303(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_304(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_305(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_306(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_307(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_308(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_309(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_310(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_311(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_312(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_313(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_314(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_315(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_316(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_317(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_318(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_319(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_320(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_321(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_322(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_323(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_324(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_325(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_326(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_327(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_328(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_329(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_330(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_331(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_332(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_333(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_334(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_335(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_336(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_337(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_338(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_339(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_340(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_341(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_342(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_343(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_344(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_345(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_346(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_347(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_348(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_349(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_350(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_351(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_352(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_353(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_354(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_355(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_356(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_357(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_358(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_359(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_360(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_361(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_362(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_363(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_364(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_365(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_366(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_367(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_368(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_369(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_370(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_371(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_372(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_373(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_374(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_375(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_376(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_377(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_378(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_379(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_380(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_381(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_382(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_383(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_384(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_385(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_386(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_387(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_388(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_389(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_390(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_391(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_392(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_393(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_394(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_395(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_396(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_397(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_398(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

export function modelStep13_399(params: ClimateModelParams13, inputSeries: number[]): number[] {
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

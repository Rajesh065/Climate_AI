// Additional ClimateAI forecasting utilities
export function forecastHorizon137_0(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.0).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_1(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_2(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_3(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.003).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_4(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_5(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.005).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_6(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.006).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_7(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.007).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_8(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.008).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_9(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.009000000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_10(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.01).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_11(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.011).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_12(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.012).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_13(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.013000000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_14(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.014).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_15(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.015).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_16(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.016).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_17(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.017).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_18(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.018000000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_19(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.019).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_20(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.02).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_21(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.021).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_22(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.022).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_23(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.023).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_24(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.024).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_25(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.025).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_26(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.026000000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_27(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.027).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_28(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.028).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_29(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.029).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_30(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.03).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_31(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.031).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_32(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.032).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_33(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.033).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_34(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.034).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_35(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.035).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_36(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.036000000000000004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_37(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.037).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_38(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.038).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_39(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.039).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_40(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.04).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_41(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.041).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_42(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.042).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_43(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.043000000000000003).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_44(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.044).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_45(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.045).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_46(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.046).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_47(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.047).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_48(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.048).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_49(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.049).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_50(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.05).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_51(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.051000000000000004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_52(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.052000000000000005).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_53(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.053).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_54(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.054).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_55(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.055).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_56(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.056).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_57(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.057).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_58(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.058).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_59(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.059000000000000004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_60(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.06).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_61(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.061).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_62(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.062).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_63(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.063).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_64(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.064).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_65(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.065).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_66(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.066).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_67(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.067).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_68(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.068).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_69(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.069).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_70(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.07).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_71(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.07100000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_72(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.07200000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_73(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.073).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_74(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.074).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_75(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.075).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_76(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.076).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_77(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.077).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_78(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.078).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_79(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.079).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_80(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.08).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_81(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.081).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_82(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.082).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_83(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.083).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_84(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.084).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_85(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.085).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_86(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.08600000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_87(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.08700000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_88(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.088).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_89(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.089).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_90(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.09).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_91(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.091).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_92(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.092).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_93(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.093).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_94(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.094).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_95(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.095).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_96(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.096).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_97(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.097).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_98(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.098).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_99(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.099).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_100(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.1).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_101(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.101).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_102(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.10200000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_103(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.10300000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_104(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.10400000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_105(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.105).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_106(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.106).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_107(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.107).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_108(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.108).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_109(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.109).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_110(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.11).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_111(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.111).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_112(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.112).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_113(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.113).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_114(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.114).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_115(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.115).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_116(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.116).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_117(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.117).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_118(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.11800000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_119(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.11900000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_120(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.12).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_121(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.121).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_122(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.122).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_123(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.123).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_124(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.124).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_125(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.125).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_126(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.126).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_127(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.127).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_128(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.128).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_129(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.129).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_130(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.13).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_131(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.131).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_132(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.132).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_133(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.133).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_134(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.134).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_135(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.135).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_136(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.136).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_137(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.137).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_138(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.138).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_139(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.139).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_140(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_141(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14100000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_142(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14200000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_143(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14300000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_144(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14400000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_145(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.145).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_146(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.146).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_147(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.147).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_148(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.148).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_149(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.149).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_150(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.15).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_151(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.151).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_152(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.152).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_153(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.153).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_154(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.154).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_155(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.155).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_156(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.156).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_157(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.157).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_158(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.158).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_159(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.159).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_160(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.16).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_161(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.161).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_162(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.162).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_163(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.163).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_164(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.164).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_165(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.165).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_166(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.166).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_167(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.167).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_168(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.168).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_169(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.169).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_170(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_171(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.171).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_172(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17200000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_173(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17300000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_174(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17400000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_175(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17500000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_176(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.176).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_177(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.177).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_178(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.178).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_179(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.179).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_180(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.18).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_181(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.181).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_182(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.182).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_183(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.183).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_184(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.184).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_185(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.185).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_186(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.186).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_187(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.187).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_188(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.188).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_189(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.189).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_190(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.19).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_191(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.191).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_192(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.192).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_193(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.193).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_194(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.194).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_195(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.195).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_196(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.196).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_197(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.197).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_198(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.198).toFixed(3)));
  }
  return result;
}

export function forecastHorizon137_199(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.199).toFixed(3)));
  }
  return result;
}

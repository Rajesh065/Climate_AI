// Additional ClimateAI forecasting utilities
export function forecastHorizon138_0(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.0).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_1(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_2(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_3(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.003).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_4(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_5(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.005).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_6(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.006).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_7(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.007).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_8(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.008).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_9(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.009000000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_10(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.01).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_11(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.011).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_12(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.012).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_13(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.013000000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_14(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.014).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_15(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.015).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_16(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.016).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_17(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.017).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_18(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.018000000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_19(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.019).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_20(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.02).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_21(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.021).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_22(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.022).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_23(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.023).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_24(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.024).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_25(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.025).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_26(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.026000000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_27(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.027).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_28(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.028).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_29(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.029).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_30(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.03).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_31(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.031).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_32(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.032).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_33(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.033).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_34(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.034).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_35(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.035).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_36(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.036000000000000004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_37(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.037).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_38(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.038).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_39(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.039).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_40(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.04).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_41(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.041).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_42(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.042).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_43(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.043000000000000003).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_44(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.044).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_45(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.045).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_46(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.046).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_47(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.047).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_48(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.048).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_49(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.049).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_50(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.05).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_51(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.051000000000000004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_52(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.052000000000000005).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_53(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.053).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_54(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.054).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_55(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.055).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_56(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.056).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_57(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.057).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_58(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.058).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_59(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.059000000000000004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_60(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.06).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_61(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.061).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_62(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.062).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_63(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.063).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_64(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.064).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_65(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.065).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_66(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.066).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_67(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.067).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_68(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.068).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_69(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.069).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_70(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.07).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_71(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.07100000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_72(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.07200000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_73(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.073).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_74(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.074).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_75(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.075).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_76(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.076).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_77(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.077).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_78(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.078).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_79(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.079).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_80(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.08).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_81(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.081).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_82(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.082).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_83(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.083).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_84(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.084).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_85(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.085).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_86(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.08600000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_87(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.08700000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_88(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.088).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_89(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.089).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_90(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.09).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_91(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.091).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_92(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.092).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_93(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.093).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_94(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.094).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_95(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.095).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_96(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.096).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_97(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.097).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_98(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.098).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_99(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.099).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_100(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.1).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_101(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.101).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_102(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.10200000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_103(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.10300000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_104(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.10400000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_105(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.105).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_106(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.106).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_107(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.107).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_108(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.108).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_109(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.109).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_110(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.11).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_111(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.111).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_112(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.112).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_113(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.113).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_114(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.114).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_115(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.115).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_116(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.116).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_117(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.117).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_118(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.11800000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_119(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.11900000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_120(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.12).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_121(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.121).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_122(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.122).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_123(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.123).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_124(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.124).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_125(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.125).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_126(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.126).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_127(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.127).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_128(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.128).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_129(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.129).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_130(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.13).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_131(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.131).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_132(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.132).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_133(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.133).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_134(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.134).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_135(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.135).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_136(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.136).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_137(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.137).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_138(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.138).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_139(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.139).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_140(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_141(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14100000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_142(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14200000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_143(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14300000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_144(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14400000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_145(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.145).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_146(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.146).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_147(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.147).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_148(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.148).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_149(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.149).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_150(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.15).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_151(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.151).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_152(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.152).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_153(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.153).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_154(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.154).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_155(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.155).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_156(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.156).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_157(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.157).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_158(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.158).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_159(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.159).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_160(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.16).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_161(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.161).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_162(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.162).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_163(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.163).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_164(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.164).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_165(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.165).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_166(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.166).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_167(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.167).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_168(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.168).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_169(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.169).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_170(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_171(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.171).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_172(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17200000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_173(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17300000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_174(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17400000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_175(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17500000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_176(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.176).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_177(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.177).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_178(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.178).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_179(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.179).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_180(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.18).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_181(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.181).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_182(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.182).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_183(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.183).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_184(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.184).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_185(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.185).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_186(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.186).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_187(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.187).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_188(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.188).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_189(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.189).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_190(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.19).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_191(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.191).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_192(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.192).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_193(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.193).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_194(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.194).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_195(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.195).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_196(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.196).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_197(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.197).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_198(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.198).toFixed(3)));
  }
  return result;
}

export function forecastHorizon138_199(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.199).toFixed(3)));
  }
  return result;
}

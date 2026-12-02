// Additional ClimateAI forecasting utilities
export function forecastHorizon121_0(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.0).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_1(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_2(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_3(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.003).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_4(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_5(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.005).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_6(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.006).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_7(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.007).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_8(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.008).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_9(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.009000000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_10(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.01).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_11(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.011).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_12(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.012).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_13(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.013000000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_14(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.014).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_15(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.015).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_16(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.016).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_17(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.017).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_18(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.018000000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_19(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.019).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_20(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.02).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_21(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.021).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_22(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.022).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_23(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.023).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_24(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.024).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_25(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.025).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_26(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.026000000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_27(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.027).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_28(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.028).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_29(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.029).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_30(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.03).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_31(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.031).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_32(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.032).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_33(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.033).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_34(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.034).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_35(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.035).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_36(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.036000000000000004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_37(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.037).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_38(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.038).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_39(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.039).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_40(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.04).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_41(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.041).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_42(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.042).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_43(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.043000000000000003).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_44(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.044).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_45(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.045).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_46(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.046).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_47(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.047).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_48(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.048).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_49(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.049).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_50(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.05).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_51(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.051000000000000004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_52(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.052000000000000005).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_53(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.053).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_54(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.054).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_55(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.055).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_56(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.056).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_57(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.057).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_58(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.058).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_59(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.059000000000000004).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_60(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.06).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_61(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.061).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_62(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.062).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_63(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.063).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_64(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.064).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_65(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.065).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_66(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.066).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_67(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.067).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_68(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.068).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_69(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.069).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_70(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.07).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_71(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.07100000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_72(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.07200000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_73(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.073).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_74(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.074).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_75(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.075).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_76(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.076).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_77(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.077).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_78(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.078).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_79(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.079).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_80(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.08).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_81(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.081).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_82(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.082).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_83(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.083).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_84(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.084).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_85(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.085).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_86(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.08600000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_87(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.08700000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_88(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.088).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_89(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.089).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_90(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.09).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_91(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.091).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_92(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.092).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_93(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.093).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_94(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.094).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_95(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.095).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_96(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.096).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_97(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.097).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_98(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.098).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_99(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.099).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_100(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.1).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_101(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.101).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_102(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.10200000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_103(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.10300000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_104(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.10400000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_105(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.105).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_106(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.106).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_107(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.107).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_108(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.108).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_109(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.109).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_110(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.11).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_111(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.111).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_112(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.112).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_113(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.113).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_114(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.114).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_115(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.115).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_116(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.116).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_117(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.117).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_118(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.11800000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_119(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.11900000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_120(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.12).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_121(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.121).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_122(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.122).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_123(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.123).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_124(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.124).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_125(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.125).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_126(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.126).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_127(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.127).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_128(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.128).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_129(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.129).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_130(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.13).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_131(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.131).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_132(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.132).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_133(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.133).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_134(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.134).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_135(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.135).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_136(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.136).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_137(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.137).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_138(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.138).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_139(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.139).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_140(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_141(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14100000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_142(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14200000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_143(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14300000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_144(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.14400000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_145(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.145).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_146(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.146).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_147(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.147).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_148(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.148).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_149(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.149).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_150(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.15).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_151(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.151).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_152(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.152).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_153(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.153).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_154(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.154).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_155(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.155).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_156(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.156).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_157(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.157).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_158(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.158).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_159(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.159).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_160(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.16).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_161(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.161).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_162(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.162).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_163(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.163).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_164(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.164).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_165(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.165).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_166(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.166).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_167(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.167).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_168(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.168).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_169(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.169).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_170(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_171(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.171).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_172(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17200000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_173(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17300000000000001).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_174(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17400000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_175(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.17500000000000002).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_176(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.176).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_177(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.177).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_178(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.178).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_179(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.179).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_180(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.18).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_181(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.181).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_182(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.182).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_183(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.183).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_184(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.184).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_185(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.185).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_186(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.186).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_187(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.187).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_188(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.188).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_189(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.189).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_190(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.19).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_191(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.191).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_192(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.192).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_193(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.193).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_194(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.194).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_195(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.195).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_196(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.196).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_197(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.197).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_198(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.198).toFixed(3)));
  }
  return result;
}

export function forecastHorizon121_199(history: number[], horizon: number): number[] {
  if (history.length === 0) return Array(horizon).fill(0);
  const mean = history.reduce((a,b)=>a+b,0) / history.length;
  const result: number[] = [];
  for (let i = 0; i < horizon; i++) {
    result.push(Number((mean * (1 - 0.01 * i) + 0.199).toFixed(3)));
  }
  return result;
}

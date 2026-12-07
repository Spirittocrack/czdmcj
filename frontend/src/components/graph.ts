// free signals: https://194-242-56-10.sslip.io/m/gh
import { use } from "echarts/core";
import { GraphChart } from "echarts/charts";

export function enableGraph(): void {
  use([GraphChart]);
}

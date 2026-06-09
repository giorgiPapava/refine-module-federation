import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";
import type { KyInstance } from "ky";
import { API_URL } from "./constants";

const restDataProvider = createSimpleRestDataProvider({
  apiURL: API_URL,
});

export const dataProvider = restDataProvider.dataProvider;
export const kyInstance: KyInstance = restDataProvider.kyInstance;

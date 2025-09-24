import { get } from "../utils";

export const getProductList = async () => {
  const result = await get("products");
  return result;
};

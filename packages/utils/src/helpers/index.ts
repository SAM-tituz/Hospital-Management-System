export function delay(seconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

export * from "./error";
export * from "./conversion";
export * from "./format";
export * from "./debounce";
export * from "./text";
export * from "./blob";
export * from "./composition";
// export * from "./parsers";
export * from "./data-table";
export * from "./id";
export * from "./time-picker";
export * from "./search-param";

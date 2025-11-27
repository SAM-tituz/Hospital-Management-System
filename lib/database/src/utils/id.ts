import { customAlphabet } from "nanoid";

interface GenerateIdOptions {
  length?: number;
  separator?: string;
}


export function generateId(
  prefix?: string,
  { length = 12, separator = "_" }: GenerateIdOptions = {}
) {
  const id = customAlphabet(
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    length
  )();
  return prefix ? `${prefix}${separator}${id}` : id;
}

export function generateNumericId(
  prefix?: string,
  { length = 4, separator = "-" }: GenerateIdOptions = {}
) {
  const id = customAlphabet("0123456789", length)();
  return prefix ? `${prefix}${separator}${id}` : id;
}



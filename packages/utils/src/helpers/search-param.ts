// import type { Enquiry } from "@utils/types";
// import { createSearchParamsCache, parseAsInteger } from "nuqs/server";
// import { getSortingStateParser } from "./parsers";

// export const searchParamsCache = createSearchParamsCache({
//   page: parseAsInteger.withDefault(1),
//   limit: parseAsInteger.withDefault(10),
//   sort: getSortingStateParser<Enquiry>().withDefault([{ id: "createdAt", desc: true }]),
// });

// export type CachedSearchParams = Awaited<ReturnType<typeof searchParamsCache.parse>>;

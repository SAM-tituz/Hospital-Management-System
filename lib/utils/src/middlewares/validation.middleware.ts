import type { ZodObject } from "zod";

import { type AppController, catchAsync } from "@lib/utils/errors";

export const validateRequest = (schema: ZodObject): AppController =>
  catchAsync(async (req, _res, next) => {
    req.parsed = await schema.parseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  });

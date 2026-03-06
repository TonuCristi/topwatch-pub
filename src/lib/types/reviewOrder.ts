import z from "zod";

import { orderDetailsSchema } from "../validators/orderDetails.schema";

export type OrderDetailsForm = z.infer<typeof orderDetailsSchema>;

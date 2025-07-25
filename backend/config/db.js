import { neon } from "@neondatabase/serverless";

import "dotenv/config";

// creates a sql connection to out DB URL
export const sql = neon(process.env.Database_URL);

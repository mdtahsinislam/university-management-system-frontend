// // // src/lib/bkash.ts

// // //D:\university-management-system-frontend\src\lib\bkash.ts
// // const BKASH_BASE = process.env.BKASH_BASE_URL!;
// // const USERNAME = process.env.BKASH_USERNAME!;
// // const PASSWORD = process.env.BKASH_PASSWORD!;
// // const APP_KEY = process.env.BKASH_APP_KEY!;
// // const APP_SECRET = process.env.BKASH_APP_SECRET!;

// // let cachedToken: { id_token: string; expires_at: number } | null = null;

// // export async function getBkashToken() {
// //   if (cachedToken && Date.now() < cachedToken.expires_at) {
// //     return cachedToken.id_token;
// //   }

// //   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/token/grant`, {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //       Accept: "application/json",
// //       username: USERNAME,
// //       password: PASSWORD,
// //     },
// //     body: JSON.stringify({
// //       app_key: APP_KEY,
// //       app_secret: APP_SECRET,
// //     }),
// //   });

// //   const data = await res.json();
// //   if (!data.id_token) throw new Error("Failed to get bKash token");

// //   cachedToken = {
// //     id_token: data.id_token,
// //     expires_at: Date.now() + (data.expires_in - 60) * 1000,
// //   };

// //   return data.id_token;
// // }

// // export async function createBkashPayment({
// //   amount,
// //   invoice,
// //   callbackURL,
// // }: {
// //   amount: string;
// //   invoice: string;
// //   callbackURL: string;
// // }) {
// //   const token = await getBkashToken();

// //   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/create`, {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //       Accept: "application/json",
// //       authorization: token,
// //       "x-app-key": APP_KEY,
// //     },
// //     body: JSON.stringify({
// //       mode: "0011",
// //       payerReference: " ",
// //       callbackURL,
// //       amount,
// //       currency: "BDT",
// //       intent: "sale",
// //       merchantInvoiceNumber: invoice,
// //     }),
// //   });

// //   return res.json();
// // }

// // export async function executeBkashPayment(paymentID: string) {
// //   const token = await getBkashToken();

// //   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/execute`, {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //       Accept: "application/json",
// //       authorization: token,
// //       "x-app-key": APP_KEY,
// //     },
// //     body: JSON.stringify({ paymentID }),
// //   });

// //   return res.json();
// // }

// // export async function queryBkashPayment(paymentID: string) {
// //   const token = await getBkashToken();

// //   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/payment/status`, {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //       Accept: "application/json",
// //       authorization: token,
// //       "x-app-key": APP_KEY,
// //     },
// //     body: JSON.stringify({ paymentID }),
// //   });

// //   return res.json();
// // }



// //D:\university-management-system-frontend\src\lib\bkash.ts


// // const BKASH_BASE =
// //   process.env.BKASH_BASE_URL ||
// //   "https://tokenized.sandbox.bka.sh/v1.2.0-beta";

// // const BKASH_USERNAME = process.env.BKASH_USERNAME || "";
// // const BKASH_PASSWORD = process.env.BKASH_PASSWORD || "";
// // const BKASH_APP_KEY = process.env.BKASH_APP_KEY || "";
// // const BKASH_APP_SECRET = process.env.BKASH_APP_SECRET || "";

// // let cachedToken: { id_token: string; expiresAt: number } | null = null;

// // async function getBkashToken(): Promise<string> {
// //   if (cachedToken && Date.now() < cachedToken.expiresAt) {
// //     return cachedToken.id_token;
// //   }

// //   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/token/grant`, {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //       Accept: "application/json",
// //       username: BKASH_USERNAME,
// //       password: BKASH_PASSWORD,
// //     },
// //     body: JSON.stringify({
// //       app_key: BKASH_APP_KEY,
// //       app_secret: BKASH_APP_SECRET,
// //     }),
// //   });

// //   const data = await res.json();

// //   if (!data.id_token) {
// //     console.error("bKash grant token error:", data);
// //     throw new Error(data.statusMessage || "Failed to get bKash token");
// //   }

// //   // token ~ 1 hour; refresh a bit early
// //   cachedToken = {
// //     id_token: data.id_token,
// //     expiresAt: Date.now() + 50 * 60 * 1000,
// //   };

// //   return data.id_token;
// // }

// // export async function createBkashPayment(params: {
// //   amount: string;
// //   invoice: string;
// //   callbackURL: string;
// // }) {
// //   const idToken = await getBkashToken();

// //   // IMPORTANT: callbackURL should be BASE url (no required query).
// //   // bKash itself appends ?paymentID=...&status=success|failure|cancel
// //   const body = {
// //     mode: "0011",
// //     payerReference: params.invoice,
// //     callbackURL: params.callbackURL,
// //     amount: params.amount,
// //     currency: "BDT",
// //     intent: "sale",
// //     merchantInvoiceNumber: params.invoice,
// //   };

// //   console.log("bKash create body:", body);

// //   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/create`, {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //       Accept: "application/json",
// //       authorization: idToken,
// //       "x-app-key": BKASH_APP_KEY,
// //     },
// //     body: JSON.stringify(body),
// //   });

// //   const data = await res.json();
// //   console.log("bKash create response:", data);
// //   return data;
// // }

// // export async function executeBkashPayment(paymentID: string) {
// //   const idToken = await getBkashToken();

// //   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/execute`, {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //       Accept: "application/json",
// //       authorization: idToken,
// //       "x-app-key": BKASH_APP_KEY,
// //     },
// //     body: JSON.stringify({ paymentID }),
// //   });

// //   const data = await res.json();
// //   console.log("bKash execute response:", data);
// //   return data;
// // }



// //D:\university-management-system-frontend\src\lib\bkash.ts

// const BKASH_BASE =
//   process.env.BKASH_BASE_URL ||
//   "https://tokenized.sandbox.bka.sh/v1.2.0-beta";

// const BKASH_USERNAME = process.env.BKASH_USERNAME || "";
// const BKASH_PASSWORD = process.env.BKASH_PASSWORD || "";
// const BKASH_APP_KEY = process.env.BKASH_APP_KEY || "";
// const BKASH_APP_SECRET = process.env.BKASH_APP_SECRET || "";

// let cachedToken: { id_token: string; expiresAt: number } | null = null;

// async function getBkashToken(): Promise<string> {
//   if (cachedToken && Date.now() < cachedToken.expiresAt) {
//     return cachedToken.id_token;
//   }

//   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/token/grant`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Accept: "application/json",
//       username: BKASH_USERNAME,
//       password: BKASH_PASSWORD,
//     },
//     body: JSON.stringify({
//       app_key: BKASH_APP_KEY,
//       app_secret: BKASH_APP_SECRET,
//     }),
//   });

//   const data = await res.json();

//   if (!data.id_token) {
//     console.error("bKash grant token error:", data);
//     throw new Error(data.statusMessage || "Failed to get bKash token");
//   }

//   // token ~ 1 hour; refresh a bit early
//   cachedToken = {
//     id_token: data.id_token,
//     expiresAt: Date.now() + 50 * 60 * 1000,
//   };

//   return data.id_token;
// }

// export async function createBkashPayment(params: {
//   amount: string;
//   invoice: string;
//   callbackURL: string;
// }) {
//   const idToken = await getBkashToken();

//   // IMPORTANT: callbackURL should be BASE url (no required query).
//   // bKash itself appends ?paymentID=...&status=success|failure|cancel
//   const body = {
//     mode: "0011",
//     payerReference: params.invoice,
//     callbackURL: params.callbackURL,
//     amount: params.amount,
//     currency: "BDT",
//     intent: "sale",
//     merchantInvoiceNumber: params.invoice,
//   };

//   console.log("bKash create body:", body);

//   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/create`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Accept: "application/json",
//       authorization: idToken,
//       "x-app-key": BKASH_APP_KEY,
//     },
//     body: JSON.stringify(body),
//   });

//   const data = await res.json();
//   console.log("bKash create response:", data);
//   return data;
// }

// export async function executeBkashPayment(paymentID: string) {
//   const idToken = await getBkashToken();

//   const res = await fetch(`${BKASH_BASE}/tokenized/checkout/execute`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       Accept: "application/json",
//       authorization: idToken,
//       "x-app-key": BKASH_APP_KEY,
//     },
//     body: JSON.stringify({ paymentID }),
//   });

//   const data = await res.json();
//   console.log("bKash execute response:", data);
//   return data;
// }

//bismillah Allah help me perfactly run bkash

//D:\university-management-system-frontend\src\lib\bkash.ts
import "server-only";

const BKASH_BASE_URL = (
  process.env.BKASH_BASE_URL ||
  "https://tokenized.sandbox.bka.sh/v1.2.0-beta"
).replace(/\/+$/, "");

const USERNAME = process.env.BKASH_USERNAME;
const PASSWORD = process.env.BKASH_PASSWORD;
const APP_KEY = process.env.BKASH_APP_KEY;
const APP_SECRET = process.env.BKASH_APP_SECRET;

type BkashResponse = {
  statusCode?: string;
  statusMessage?: string;
  id_token?: string;
  expires_in?: number;
  paymentID?: string;
  bkashURL?: string;
  transactionStatus?: string;
  trxID?: string;
  amount?: string;
  currency?: string;
  merchantInvoiceNumber?: string;
  [key: string]: unknown;
};

let cachedToken: {
  token: string;
  expiresAt: number;
} | null = null;

function validateCredentials() {
  if (!USERNAME || !PASSWORD || !APP_KEY || !APP_SECRET) {
    throw new Error("Missing bKash environment credentials");
  }
}

async function bkashRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<BkashResponse> {
  const response = await fetch(
    `${BKASH_BASE_URL}${endpoint}`,
    {
      ...options,
      cache: "no-store",
      signal: AbortSignal.timeout(30000),
    }
  );

  const raw = await response.text();

  let data: BkashResponse;

  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error(
      `Invalid bKash response. HTTP ${response.status}`
    );
  }

  if (!response.ok) {
    throw new Error(
      data.statusMessage ||
      `bKash API HTTP ${response.status}`
    );
  }

  return data;
}

// 1. Grant token
export async function getBkashToken(): Promise<string> {
  validateCredentials();

  if (
    cachedToken &&
    Date.now() < cachedToken.expiresAt
  ) {
    return cachedToken.token;
  }

  const data = await bkashRequest(
    "/tokenized/checkout/token/grant",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        username: USERNAME!,
        password: PASSWORD!,
      },
      body: JSON.stringify({
        app_key: APP_KEY,
        app_secret: APP_SECRET,
      }),
    }
  );

  if (
    data.statusCode !== "0000" ||
    !data.id_token
  ) {
    throw new Error(
      data.statusMessage || "bKash token generation failed"
    );
  }

  const expiresIn = Number(data.expires_in || 3600);

  cachedToken = {
    token: data.id_token,
    expiresAt: Date.now() + Math.max(60, expiresIn - 300) * 1000,
  };

  return data.id_token;
}

// Common headers
async function getPaymentHeaders() {
  const token = await getBkashToken();

  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: token,
    "X-App-Key": APP_KEY!,
  };
}

// 2. Create payment
export async function createBkashPayment(params: {
  amount: string;
  invoice: string;
  callbackURL: string;
}) {
  const headers = await getPaymentHeaders();

  const callback = new URL(params.callbackURL);

  if (callback.protocol !== "https:") {
    throw new Error("bKash callback must use HTTPS");
  }

  if (callback.search || callback.hash) {
    throw new Error(
      "Callback URL must not contain query parameters or hash"
    );
  }

  const body = {
    mode: "0011",
    payerReference: params.invoice,
    callbackURL: callback.toString(),
    amount: params.amount,
    currency: "BDT",
    intent: "sale",
    merchantInvoiceNumber: params.invoice,
  };

  const data = await bkashRequest(
    "/tokenized/checkout/create",
    {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    }
  );

  if (
    data.statusCode !== "0000" ||
    !data.paymentID ||
    !data.bkashURL
  ) {
    throw new Error(
      data.statusMessage || "bKash payment creation failed"
    );
  }

  return data;
}

// 3. Execute payment
export async function executeBkashPayment(
  paymentID: string
) {
  const headers = await getPaymentHeaders();

  return bkashRequest(
    "/tokenized/checkout/execute",
    {
      method: "POST",
      headers,
      body: JSON.stringify({ paymentID }),
    }
  );
}

// 4. Query payment status
export async function queryBkashPayment(
  paymentID: string
) {
  const headers = await getPaymentHeaders();

  return bkashRequest(
    "/tokenized/checkout/payment/status",
    {
      method: "POST",
      headers,
      body: JSON.stringify({ paymentID }),
    }
  );
}

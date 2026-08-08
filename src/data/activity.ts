/**
 * The recent-activity list on the Home screen. Static demo data, exactly as it
 * appears in the Figma frames — it is wallpaper for the salary-advance flow,
 * not something the flow calculates.
 */

export type TransactionType = "bill" | "out" | "in";

export type Transaction = {
  id: string;
  title: string;
  time: string;
  /** Signed, in PKR. Negative is money leaving the wallet. */
  amount: number;
  type: TransactionType;
};

export type ActivityGroup = {
  heading: string;
  transactions: Transaction[];
};

export const ACTIVITY: ActivityGroup[] = [
  {
    heading: "Today · 6 August",
    transactions: [
      {
        id: "k-electric",
        title: "K-Electric bill",
        time: "11:19 AM",
        amount: -4_180,
        type: "bill",
      },
      {
        id: "foodpanda",
        title: "Foodpanda",
        time: "10:02 AM",
        amount: -890,
        type: "out",
      },
    ],
  },
  {
    heading: "Yesterday · 5 August",
    transactions: [
      {
        id: "jazz",
        title: "Jazz top-up",
        time: "08:54 PM",
        amount: -500,
        type: "out",
      },
      {
        id: "kashif",
        title: "From Kashif Mughal",
        time: "12:38 PM",
        amount: 2_000,
        type: "in",
      },
      {
        id: "imtiaz",
        title: "Imtiaz Super Market",
        time: "05:23 PM",
        amount: -3_240,
        type: "out",
      },
    ],
  },
];

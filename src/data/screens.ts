/* Real homepage captures (December 2026) in public/screens. `d` and `m` are the
   pixel heights of the 1240px desktop and 440px phone images; `light` is the
   brand colour the room is lit with in the work showcase. */
export type Screen = { d: number; m: number; light: string; url: string };

export const screens: Record<string, Screen> = {
  "cencal-motorsport": { d: 3617, m: 2708, light: "#1f8fc4", url: "cencalmotorsport.com" },
  "dodo-chocolates": { d: 3617, m: 2708, light: "#c9982f", url: "dodochocolates.com" },
  "iligan-cheesecake-house": { d: 3203, m: 2888, light: "#b4481f", url: "Client preview" },
  "salted-seas": { d: 3427, m: 2708, light: "#1a97a6", url: "saltedseas.com" },
  "nipnu": { d: 3703, m: 2708, light: "#d9736a", url: "nipnucover.com" },
  "marcozo": { d: 3100, m: 2708, light: "#8e1420", url: "marcozo.com" },
  "flowpouch": { d: 2204, m: 2708, light: "#1f9d55", url: "flowpouch.com" },
  "geminos": { d: 1223, m: 1117, light: "#2b49d8", url: "geminos.store" },
  "pagulayan-cues": { d: 3066, m: 2708, light: "#d9a514", url: "pagulayancues.com" },
  "sudorcure": { d: 3617, m: 2708, light: "#2f7fb8", url: "sudorcure.com" },
  "two-brothers-grooming": { d: 3255, m: 2708, light: "#1f5a3c", url: "twobrothersgrooming.com" },
  "bia-skin": { d: 1550, m: 1692, light: "#a8685c", url: "biaskin.com" },
};

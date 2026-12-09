/**
 * All troubleshooting guides live here. To add one, copy an entry and change it:
 * the home page, its own page (/guides/<slug>), the sitemap and the social
 * preview image are all generated from this list.
 *
 * In steps, wrap a command in `backticks` to show it as code with a Copy button.
 */
import { guidesTl } from "./guides.tl";

export const categories = ["Network", "Printer", "Account", "Email", "Slow PC", "Hardware", "Software"] as const;
export type Category = (typeof categories)[number];

export type Guide = {
  slug: string;
  category: Category;
  title: string;
  /** Extra search words (not shown). */
  keywords: string;
  steps: string[];
  /** Shown under "Ask IT for help if:". */
  escalate: string;
};

export const guides: Guide[] = [
  {
    slug: "wifi-no-internet",
    category: "Network",
    title: "Connected to Wi-Fi but no internet",
    keywords: "wifi internet offline dns",
    steps: [
      "Check if other devices on the same Wi-Fi also have no internet.",
      "Turn Wi-Fi off and on, or toggle Airplane mode.",
      "Forget the network, then reconnect and re-enter the password.",
      "Unplug the router/modem for 30 seconds, plug it back in, and wait 2 minutes.",
      "Flush DNS: Windows `ipconfig /flushdns`; Mac `sudo dscacheutil -flushcache`.",
    ],
    escalate: "All devices are offline after restarting the router. The problem is likely the provider or the network, so report it.",
  },
  {
    slug: "wifi-slow",
    category: "Network",
    title: "Wi-Fi is slow",
    keywords: "wifi slow speed lag",
    steps: [
      "Move closer to the router and away from walls and microwaves.",
      "Pause large downloads, cloud backups, and video streams.",
      "Run a speed test, then compare with a cable connection.",
      "Join the 5 GHz network if you see one.",
      "Restart the router and your device.",
    ],
    escalate: "Cable is also slow, or only some websites are slow.",
  },
  {
    slug: "vpn-not-connecting",
    category: "Network",
    title: "VPN will not connect",
    keywords: "vpn remote work connect",
    steps: [
      "Confirm normal internet works first.",
      "Close and reopen the VPN app, then try again.",
      "Re-enter your credentials and use a fresh MFA code.",
      "Switch network (for example, phone hotspot) and retry.",
      "Write down the exact error message.",
    ],
    escalate: "The same error appears on another network. Send IT the error message.",
  },
  {
    slug: "printer-offline",
    category: "Printer",
    title: "Printer shows offline",
    keywords: "printer offline not printing",
    steps: [
      "Check the printer is on, has paper, and shows no error light.",
      "Make sure the printer and your computer use the same network.",
      "Set it as the default printer and untick Use Printer Offline.",
      "Restart the Print Spooler service (Windows: Services, Print Spooler, Restart).",
      "Remove the printer and add it again.",
    ],
    escalate: "The printer shows an error code or paper jam you cannot clear.",
  },
  {
    slug: "print-queue-stuck",
    category: "Printer",
    title: "Print job stuck in queue",
    keywords: "printer queue stuck spooler",
    steps: [
      "Open the print queue and cancel all documents.",
      "Restart the Print Spooler service.",
      "Restart the printer.",
      "Print a single page to test.",
    ],
    escalate: "New jobs still get stuck after a restart.",
  },
  {
    slug: "password-locked-out",
    category: "Account",
    title: "Forgot password or locked out",
    keywords: "password locked account reset login",
    steps: [
      "Check Caps Lock and the keyboard language.",
      "Wait 15 to 30 minutes if your account locks after failed attempts.",
      "Use the self-service password reset page if your company has one.",
      "Contact IT with your employee ID for a manual reset.",
    ],
    escalate: "You get a lockout or security alert you did not cause. Never share your password with anyone, including IT.",
  },
  {
    slug: "mfa-code-rejected",
    category: "Account",
    title: "MFA code is rejected",
    keywords: "mfa 2fa authenticator code otp",
    steps: [
      "Wait for the next code and enter it quickly.",
      "Set your phone date and time to automatic.",
      "Update the authenticator app and check you used the right account entry.",
      "Try another sign-in method if one is set up.",
    ],
    escalate: "You lost or replaced your phone. IT must reset your MFA.",
  },
  {
    slug: "outlook-not-syncing",
    category: "Email",
    title: "Outlook not syncing or receiving",
    keywords: "outlook email sync inbox receive",
    steps: [
      "Check your internet connection.",
      "Turn off Work Offline (Send/Receive tab).",
      "Check Junk and the mailbox size limit.",
      "Close and reopen Outlook, or restart your computer.",
      "Try webmail to see if mail arrives there.",
    ],
    escalate: "Webmail also fails or shows your mailbox as full.",
  },
  {
    slug: "email-stuck-in-outbox",
    category: "Email",
    title: "Email stuck in Outbox",
    keywords: "outbox send email attachment stuck",
    steps: [
      "Check the recipient address for typos.",
      "Remove large attachments (many mail systems limit around 20 to 25 MB) and share a link instead.",
      "Open the message, then click Send again.",
      "Restart Outlook.",
    ],
    escalate: "Mail stays stuck after removing attachments.",
  },
  {
    slug: "computer-slow",
    category: "Slow PC",
    title: "Computer is slow or freezing",
    keywords: "slow freeze lag cpu memory disk",
    steps: [
      "Save your work and restart.",
      "Open Task Manager (Ctrl+Shift+Esc) or Activity Monitor and close apps using high CPU or memory.",
      "Close extra browser tabs and startup programs.",
      "Keep at least 10 to 15 percent of the disk free.",
      "Install pending system updates.",
    ],
    escalate: "It is still slow after restart and updates, or the fan is loud and the device is hot.",
  },
  {
    slug: "liquid-spilled-on-laptop",
    category: "Hardware",
    title: "Liquid spilled on laptop",
    keywords: "spill liquid water coffee wet drink tea soda damage",
    steps: [
      "Act fast: hold the power button until the laptop shuts off completely. Do not wait for a normal shutdown.",
      "Unplug the charger and remove everything connected: USB devices, dock, and cables. Remove the battery only if it is designed to be removed.",
      "Blot the outside with a lint-free cloth or paper towel. Do not shake it and do not use a hair dryer or heat.",
      "Turn the laptop upside down like an open tent so liquid drains away from the keyboard and the inside.",
      "Leave it in a dry, ventilated place for at least 24 to 48 hours. Do not turn it on or charge it while it dries.",
      "Do not rely on rice. It does not dry the inside and can leave dust.",
    ],
    escalate:
      "Always. Report it to IT right away and do not power it on or open it yourself. Sugary drinks (soda, juice, sweet coffee) and salt water leave residue that corrodes the board, so the laptop needs a technician as soon as possible. If it later turns on, back up your files immediately.",
  },
  {
    slug: "laptop-not-charging",
    category: "Hardware",
    title: "Laptop has no power or will not charge",
    keywords: "laptop power charger battery dead not charging turn on",
    steps: [
      "Test the wall outlet with another device, then try a different outlet. Plug in directly instead of using a surge protector.",
      "Check the charger: look for a frayed cable or bent pins, and press the cable firmly into the laptop and the adapter. Use the original charger or one with the same wattage.",
      "Remove everything plugged in: USB devices, dock, and external monitors.",
      "Do a power reset: unplug the charger, hold the power button for 15 to 30 seconds, plug the charger back in, then press power.",
      "If the battery was fully drained, leave it charging for 10 to 15 minutes before trying again.",
      "Look for signs of life: charging light, fan noise, or keyboard lights. If the fan runs but the screen is black, try an external monitor.",
    ],
    escalate:
      "There are no lights or fan sounds with a different outlet and charger, or the charger is very hot, smells burnt, or the battery looks swollen. Stop charging it and do not open the laptop yourself.",
  },
  {
    slug: "no-display-will-not-start",
    category: "Hardware",
    title: "No display or computer will not start",
    keywords: "power boot black screen display monitor",
    steps: [
      "Check the charger and power outlet, and try another outlet.",
      "Unplug everything, hold the power button for 15 seconds, then start again.",
      "For a monitor, check the cable and the selected input source.",
      "Listen for fan sounds or beeps and note any lights.",
    ],
    escalate: "The device still does not start. Do not open it yourself.",
  },
  {
    slug: "app-crashes",
    category: "Software",
    title: "App crashes or will not open",
    keywords: "app crash software error open",
    steps: [
      "Restart the app and then your computer.",
      "Update the app and your operating system.",
      "Run the app as administrator (Windows) if it needs permission.",
      "Uninstall and reinstall the app if your policy allows.",
      "Note the exact error message.",
    ],
    escalate: "The error repeats after reinstalling. Send IT a screenshot.",
  },
  {
    slug: "browser-slow",
    category: "Software",
    title: "Browser is slow or pages will not load",
    keywords: "browser chrome edge cache extension slow",
    steps: [
      "Try a private window to rule out extensions.",
      "Clear cache and cookies for the problem site.",
      "Disable extensions one by one.",
      "Update the browser or try another browser.",
    ],
    escalate: "Only one company site fails in every browser.",
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

/** Guides in the chosen language. Tagalog pages still match English search words. */
export function localizeGuides(lang: "en" | "tl"): Guide[] {
  if (lang === "en") return guides;
  return guides.map((g) => {
    const t = guidesTl[g.slug];
    if (!t || t.steps.length !== g.steps.length) {
      throw new Error(`Tagalog translation for "${g.slug}" is missing or has a different number of steps.`);
    }
    return { ...g, title: t.title, steps: t.steps, escalate: t.escalate, keywords: `${t.keywords} ${g.keywords} ${g.title}` };
  });
}

export function getLocalizedGuide(lang: "en" | "tl", slug: string) {
  return localizeGuides(lang).find((g) => g.slug === slug);
}

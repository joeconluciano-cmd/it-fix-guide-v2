/**
 * Tagalog translations of the guides, keyed by slug (see guides.ts).
 * Keep the same number of steps, in the same order, as the English guide:
 * the build fails if they don't match. Commands in `backticks` stay as-is.
 */
type Translation = { title: string; keywords: string; steps: string[]; escalate: string };

export const guidesTl: Record<string, Translation> = {
  "wifi-no-internet": {
    title: "Naka-connect sa Wi-Fi pero walang internet",
    keywords: "walang internet konek koneksyon",
    steps: [
      "Tingnan kung wala ring internet ang ibang device na naka-connect sa parehong Wi-Fi.",
      "I-off at i-on ang Wi-Fi, o i-toggle ang Airplane mode.",
      "I-forget ang network, saka mag-connect ulit at ilagay muli ang password.",
      "Tanggalin sa saksakan ang router/modem nang 30 segundo, isaksak ulit, at maghintay ng 2 minuto.",
      "I-flush ang DNS: Windows `ipconfig /flushdns`; Mac `sudo dscacheutil -flushcache`.",
    ],
    escalate:
      "Offline pa rin ang lahat ng device kahit na-restart na ang router. Malamang sa provider o sa network ang problema, kaya i-report ito.",
  },
  "wifi-slow": {
    title: "Mabagal ang Wi-Fi",
    keywords: "bagal mabagal hina mahina",
    steps: [
      "Lumapit sa router at lumayo sa mga pader at microwave.",
      "I-pause ang malalaking download, cloud backup, at video streaming.",
      "Mag-speed test, saka ikumpara sa naka-cable na koneksyon.",
      "Kumonekta sa 5 GHz na network kung mayroon.",
      "I-restart ang router at ang device mo.",
    ],
    escalate: "Mabagal din kahit naka-cable, o ilang website lang ang mabagal.",
  },
  "vpn-not-connecting": {
    title: "Ayaw kumonekta ng VPN",
    keywords: "ayaw konek work from home",
    steps: [
      "Siguraduhing gumagana muna ang normal na internet.",
      "Isara at buksan ulit ang VPN app, saka subukan muli.",
      "Ilagay ulit ang login details mo at gumamit ng bagong MFA code.",
      "Lumipat ng network (halimbawa, phone hotspot) at subukan ulit.",
      "Isulat ang eksaktong error message.",
    ],
    escalate: "Parehong error pa rin kahit sa ibang network. Ipadala sa IT ang error message.",
  },
  "printer-offline": {
    title: "Offline ang printer",
    keywords: "ayaw mag-print printer",
    steps: [
      "Tingnan kung naka-on ang printer, may papel, at walang error light.",
      "Siguraduhing nasa iisang network ang printer at ang computer mo.",
      "Gawin itong default printer at alisin ang check sa Use Printer Offline.",
      "I-restart ang Print Spooler service (Windows: Services, Print Spooler, Restart).",
      "Tanggalin ang printer at i-add ulit.",
    ],
    escalate: "May error code o paper jam ang printer na hindi mo maayos.",
  },
  "print-queue-stuck": {
    title: "Naipit ang print job sa queue",
    keywords: "naipit stuck pila ayaw mag-print",
    steps: [
      "Buksan ang print queue at i-cancel ang lahat ng dokumento.",
      "I-restart ang Print Spooler service.",
      "I-restart ang printer.",
      "Mag-print ng isang pahina para subukan.",
    ],
    escalate: "Naiipit pa rin ang mga bagong print job kahit na-restart na.",
  },
  "password-locked-out": {
    title: "Nakalimutan ang password o na-lock out",
    keywords: "nakalimutan password na-lock ayaw mag-login",
    steps: [
      "Tingnan ang Caps Lock at ang keyboard language.",
      "Maghintay ng 15 hanggang 30 minuto kung na-lock ang account mo dahil sa maling pag-login.",
      "Gamitin ang self-service password reset page kung mayroon ang kumpanya mo.",
      "Kontakin ang IT at ibigay ang employee ID mo para sa manual reset.",
    ],
    escalate:
      "May lockout o security alert na hindi ikaw ang may gawa. Huwag ibigay ang password mo kahit kanino, kahit sa IT.",
  },
  "mfa-code-rejected": {
    title: "Ayaw tanggapin ang MFA code",
    keywords: "code otp mali ayaw",
    steps: [
      "Hintayin ang susunod na code at ilagay ito agad.",
      "Gawing automatic ang date at time ng phone mo.",
      "I-update ang authenticator app at tiyaking tamang account ang ginamit mo.",
      "Sumubok ng ibang paraan ng pag-sign in kung naka-set up ito.",
    ],
    escalate: "Nawala o pinalitan mo ang phone mo. Kailangang i-reset ng IT ang MFA mo.",
  },
  "outlook-not-syncing": {
    title: "Ayaw mag-sync o tumanggap ng email ang Outlook",
    keywords: "email ayaw dumating walang dumarating",
    steps: [
      "Tingnan ang internet connection mo.",
      "I-off ang Work Offline (sa Send/Receive tab).",
      "Tingnan ang Junk folder at ang mailbox size limit.",
      "Isara at buksan ulit ang Outlook, o i-restart ang computer.",
      "Subukan ang webmail para makita kung doon dumarating ang email.",
    ],
    escalate: "Ayaw rin sa webmail, o puno na raw ang mailbox mo.",
  },
  "email-stuck-in-outbox": {
    title: "Naipit ang email sa Outbox",
    keywords: "ayaw ma-send hindi maipadala naipit",
    steps: [
      "Tingnan kung may mali sa email address ng padadalhan.",
      "Tanggalin ang malalaking attachment (madalas nasa 20 hanggang 25 MB ang limit ng maraming email system) at mag-share na lang ng link.",
      "Buksan ang message, saka i-click ulit ang Send.",
      "I-restart ang Outlook.",
    ],
    escalate: "Naiipit pa rin ang email kahit natanggal na ang mga attachment.",
  },
  "computer-slow": {
    title: "Mabagal o nagha-hang ang computer",
    keywords: "mabagal bagal hang nagha-hang lag",
    steps: [
      "I-save ang ginagawa mo at mag-restart.",
      "Buksan ang Task Manager (Ctrl+Shift+Esc) o Activity Monitor at isara ang mga app na malakas kumain ng CPU o memory.",
      "Isara ang sobrang browser tab at mga startup program.",
      "Mag-iwan ng hindi bababa sa 10 hanggang 15 porsiyentong bakanteng espasyo sa disk.",
      "I-install ang mga nakabinbing system update.",
    ],
    escalate: "Mabagal pa rin kahit na-restart at na-update na, o maingay ang fan at mainit ang device.",
  },
  "liquid-spilled-on-laptop": {
    title: "Natapunan ng likido ang laptop",
    keywords: "natapunan basa tubig kape inumin softdrinks",
    steps: [
      "Kumilos agad: pindutin nang matagal ang power button hanggang tuluyang mamatay ang laptop. Huwag nang hintayin ang normal na shutdown.",
      "Tanggalin ang charger at lahat ng nakakabit: USB device, dock, at mga cable. Tanggalin lang ang battery kung talagang ginawa itong natatanggal.",
      "Punasan ang labas gamit ang telang walang himulmol o paper towel. Huwag itong alugin at huwag gumamit ng hair dryer o init.",
      "Itaob ang laptop na parang nakabukas na tent para dumaloy ang likido palayo sa keyboard at sa loob.",
      "Iwan ito sa tuyo at mahanging lugar nang hindi bababa sa 24 hanggang 48 oras. Huwag itong i-on o i-charge habang pinatutuyo.",
      "Huwag umasa sa bigas. Hindi nito napapatuyo ang loob at puwede pang mag-iwan ng alikabok.",
    ],
    escalate:
      "Palagi. I-report agad sa IT at huwag itong i-on o buksan nang mag-isa. Ang matatamis na inumin (softdrinks, juice, matamis na kape) at tubig-alat ay nag-iiwan ng latak na sumisira sa board, kaya kailangan itong madala agad sa technician. Kung bumukas ito pagkatapos, i-back up agad ang mga file mo.",
  },
  "laptop-not-charging": {
    title: "Walang power o ayaw mag-charge ang laptop",
    keywords: "ayaw mag-charge walang power patay lowbat",
    steps: [
      "Subukan ang saksakan gamit ang ibang device, saka lumipat sa ibang saksakan. Direktang isaksak sa pader sa halip na sa surge protector.",
      "Tingnan ang charger: hanapin kung may sirang cable o baluktot na pin, at idiin nang maayos ang cable sa laptop at sa adapter. Gamitin ang orihinal na charger o kaparehong wattage.",
      "Tanggalin ang lahat ng nakasaksak: USB device, dock, at external monitor.",
      "Mag-power reset: tanggalin ang charger, pindutin nang matagal ang power button nang 15 hanggang 30 segundo, isaksak ulit ang charger, saka pindutin ang power.",
      "Kung tuluyang naubos ang battery, i-charge muna ito nang 10 hanggang 15 minuto bago subukan ulit.",
      "Tingnan kung may senyales ng buhay: charging light, tunog ng fan, o ilaw ng keyboard. Kung umaandar ang fan pero itim ang screen, subukan ang external monitor.",
    ],
    escalate:
      "Walang ilaw o tunog ng fan kahit ibang saksakan at charger na, o sobrang init ng charger, amoy-sunog, o mukhang namamaga ang battery. Itigil ang pag-charge at huwag buksan ang laptop nang mag-isa.",
  },
  "no-display-will-not-start": {
    title: "Walang display o ayaw mag-start ng computer",
    keywords: "ayaw bumukas itim na screen walang display",
    steps: [
      "Tingnan ang charger at saksakan, at sumubok ng ibang saksakan.",
      "Tanggalin ang lahat ng nakakabit, pindutin nang matagal ang power button nang 15 segundo, saka i-on ulit.",
      "Kung monitor, tingnan ang cable at ang napiling input source.",
      "Pakinggan kung may tunog ng fan o beep, at tandaan ang mga ilaw.",
    ],
    escalate: "Ayaw pa ring mag-start ng device. Huwag itong buksan nang mag-isa.",
  },
  "app-crashes": {
    title: "Nagka-crash o ayaw bumukas ng app",
    keywords: "ayaw bumukas nagsasara error",
    steps: [
      "I-restart ang app, saka ang computer mo.",
      "I-update ang app at ang operating system mo.",
      "I-run ang app as administrator (Windows) kung kailangan nito ng permiso.",
      "I-uninstall at i-install ulit ang app kung pinapayagan ng policy ninyo.",
      "Tandaan ang eksaktong error message.",
    ],
    escalate: "Lumalabas pa rin ang error kahit na-reinstall na. Magpadala ng screenshot sa IT.",
  },
  "browser-slow": {
    title: "Mabagal ang browser o ayaw mag-load ng page",
    keywords: "mabagal ayaw mag-load browser",
    steps: [
      "Subukan sa private window para malaman kung extension ang sanhi.",
      "I-clear ang cache at cookies ng site na may problema.",
      "I-disable ang mga extension nang isa-isa.",
      "I-update ang browser o sumubok ng ibang browser.",
    ],
    escalate: "Iisang company site lang ang ayaw gumana sa lahat ng browser.",
  },
};

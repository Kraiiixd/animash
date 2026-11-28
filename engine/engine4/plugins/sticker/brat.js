import { getAssetBuffer } from "../../src/lib/vanxone-asset-manager.js";
import { runMenuLoading } from "../../src/lib/menu-loading.js";
import config from "../../config.js";
import { prepareWAMessageMedia, generateWAMessageFromContent, jidNormalizedUser } from "@whiskeysockets/baileys";
const pluginConfig = {
  name: "menusticker",
  alias: ["stikermenu", "listmenustiker", "liststiker"],
  category: "sticker",
  description: "Menu sticker × - vanXone </>",
  usage: ".menusticker",
  example: ".menusticker",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 10,
  energi: 1,
  isEnabled: true,
};

const BRAT_VARIANTS = [
  { title: "🔥Gojo", description: "Sticker Gojo dengan teks", command: "gojo", sample: "× - vanXone </> gamink" },
  { title: "🐙Squid", description: "Sticker papan Squid dengan teks", command: "squid", sample: "× - vanXone </> gamink" },
  { title: "🧒Upin", description: "Sticker papan Upin dengan teks", command: "upin", sample: "× - vanXone </> gamink" },
  { title: "🌸Vermeil", description: "Sticker Vermeil dengan teks", command: "vermeil", sample: "× - vanXone </> gamink" },
  { title: "🌸Cewek", description: "Sticker cewek dengan teks", command: "cewek", sample: "× - vanXone </> gamink" },
  { title: "📝Teks Brat", description: "Sticker Brat dari teks", command: "tekss", sample: "× - vanXone </> gamink" },
  { title: "📽️Teks Video", description: "Sticker video teks animated", command: "teksvid", sample: "× - vanXone </> gamink" },
  { title: "📽️Teks Video 2", description: "Sticker video teks versi 2", command: "teksvid2", sample: "× - vanXone </> gamink" },
  { title: "📽️Gojo Video", description: "Sticker video Gojo", command: "gojovid", sample: "× - vanXone </> gamink" },
  { title: "📽️Vermeil Video", description: "Sticker video Vermeil", command: "vermeilvid", sample: "× - vanXone </> gamink" },
];

function buildVariantRows(prefix) {
  return BRAT_VARIANTS.map((item) => {
    const sample = item.sample || "× - vanXone </> gamink";
    const commandText = `${prefix}${item.command} ${sample}`;
    return {
      title: item.title,
      description: `${item.description} • ${commandText}`,
      id: commandText,
    };
  });
}

async function sendBratList(m, sock, prefix) {
  const caption =
    "✦ *LIST MENU STIKER × - vanXone </>*\n\nPilih jenis stiker atau gunakan command sesuai format yang tersedia.";
  const buttons = [
    {
      name: "single_select",
      buttonParamsJson: JSON.stringify({
        title: "MENU STIKER",
        sections: [
          {
            title: "STIKER × - vanXone </>",
            rows: buildVariantRows(prefix),
          },
        ],
      }),
    },
  ];

  await sock.sendButton(m.chat, getAssetBuffer("× - vanXone </>"), caption, m, {
    buttons,
    footer: "× - vanXone </> • Sticker Menu",
  });
}

async function sendBratMenu(m, sock, prefix) {
  const caption =
    "✦ *MENU STIKER × - vanXone </>* ✦\n\nGunakan tombol *LIST MENU STIKER* untuk melihat semua fitur stiker.";
  const buttons = [
    {
      name: "single_select",
      buttonParamsJson: JSON.stringify({
        title: "LIST MENU STIKER",
        sections: [
          {
            title: "STIKER × - vanXone </>",
            rows: buildVariantRows(prefix),
          },
        ],
      }),
    },
  ];

  await sock.sendButton(m.chat, getAssetBuffer("× - vanXone </>"), caption, m, {
    buttons,
    footer: "× - vanXone </> • Sticker",
  });
}

async function handler(m, { sock }) {
  await runMenuLoading(sock, m.chat, "menu stiker");
  const prefix = m.prefix || config.command?.prefix || ".";
  const args = (m.args || []).join(" ").trim().toLowerCase();
  if (args === "list" || args === "menu") {
    return sendBratList(m, sock, prefix);
  }
  await sendBratMenu(m, sock, prefix);
}

export { pluginConfig as config, handler };

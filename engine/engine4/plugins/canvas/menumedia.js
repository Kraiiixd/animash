import { getAssetBuffer } from "../../src/lib/vanxone-asset-manager.js";
import { runMenuLoading } from "../../src/lib/menu-loading.js";
import configOwner from "../../config.js";

const pluginConfig = {
  name: "menumedia",
  alias: ["mediamenu", "listmenumedia"],
  category: "canvas",
  description: "Menu fitur media: IQC, VOS, dan VOSV2.",
  usage: ".menumedia",
  example: ".menumedia",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 1,
  isEnabled: true,
};

function makeRows(prefix) {
  return [
    {
      title: "IQC",
      description: "Fake Quote iOS • .iqc × - vanXone </> gamink",
      id: `${prefix}iqc × - vanXone </> gamink`,
    },
    {
      title: "VOS",
      description: "Buat gambar quote dengan nama • .vos Jack,× - vanXone </> Gamink",
      id: `${prefix}vos Jack,× - vanXone </> Gamink`,
    },
    {
      title: "VOSV2",
      description: "Buat quote gaya Windows Media Player • .vosv2 × - vanXone </> GAMINK",
      id: `${prefix}vosv2 × - vanXone </> GAMINK`,
    },
  ];
}

async function sendMediaList(m, sock, prefix) {
  const rows = makeRows(prefix);
  const text =
    `╭─〔 🖼️ *× - vanXone </> MEDIA* 〕─╮\n` +
    `│ IQC • VOS • VOSV2\n` +
    `╰────────────────╯\n\n` +
    `Pilih fitur dari tombol *LIST MENU MEDIA* di bawah.`;

  const buttons = [
    {
      name: "single_select",
      buttonParamsJson: JSON.stringify({
        title: "☰ LIST MENU MEDIA",
        sections: [{ title: "MEDIA × - vanXone </>", rows }],
      }),
    },
  ];

  await sock.sendButton(m.chat, getAssetBuffer("× - vanXone </>"), text, m, {
    buttons,
    footer: "× - vanXone </> • Media",
  });
}

async function handler(m, { sock }) {
  await runMenuLoading(sock, m.chat, "menu media");
  const prefix = m.prefix || configOwner?.command?.prefix || ".";
  const args = (m.args || []).join(" ").trim().toLowerCase();

  if (args === "list" || args === "menu") {
    return sendMediaList(m, sock, prefix);
  }

  const text =
    `╭─〔 🖼️ *× - vanXone </> MEDIA* 〕─╮\n` +
    `│ IQC • VOS • VOSV2\n` +
    `╰────────────────╯\n\n` +
    `Gunakan tombol *LIST MENU MEDIA* untuk melihat cara pakai dan memilih fitur.`;

  const buttons = [
    {
      name: "single_select",
      buttonParamsJson: JSON.stringify({
        title: "☰ LIST MENU MEDIA",
        sections: [{ title: "MEDIA × - vanXone </>", rows: makeRows(prefix) }],
      }),
    },
  ];

  await sock.sendButton(m.chat, getAssetBuffer("× - vanXone </>"), text, m, {
    buttons,
    footer: "× - vanXone </> • Media",
  });

}

export { pluginConfig as config, handler };

window.HIKARI_CATALOG = {
  "yakuza-amo-de-casa": {
    id: "yakuza-amo-de-casa",
    title: "Yakuza: Amo de Casa",
    playerSeriesTitle: "De Yakuza a Amo de Casa",
    type: "Anime",
    episodes: [
      {
        ep: "1",
        title: "De Yakuza a Amo de Casa T1 E1",
        src: "https://dn800300.us.archive.org/0/items/de-yakuza-a-amo-de-casa-temp-1/100%20De%20yakuza%20a%20amo%20de%20casa%20cap%201.mp4?cnt=0",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E1.vtt",
          en: ""
        }
      },
      {
        ep: "2",
        title: "De Yakuza a Amo de Casa T1 E2",
        src: "",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E2.vtt",
          en: ""
        }
      },
      {
        ep: "3",
        title: "De Yakuza a Amo de Casa T1 E3",
        src: "",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E3.vtt",
          en: ""
        }
      },
      {
        ep: "4",
        title: "De Yakuza a Amo de Casa T1 E4",
        src: "",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E4.vtt",
          en: ""
        }
      },
      {
        ep: "5",
        title: "De Yakuza a Amo de Casa T1 E5",
        src: "",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E5.vtt",
          en: ""
        }
      },
      {
        ep: "6",
        title: "De Yakuza a Amo de Casa T1 E6",
        src: "",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E6.vtt",
          en: ""
        }
      },
      {
        ep: "7",
        title: "De Yakuza a Amo de Casa T1 E7",
        src: "",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E7.vtt",
          en: ""
        }
      },
      {
        ep: "8",
        title: "De Yakuza a Amo de Casa T1 E8",
        src: "",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E8.vtt",
          en: ""
        }
      },
      {
        ep: "9",
        title: "De Yakuza a Amo de Casa T1 E9",
        src: "",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E9.vtt",
          en: ""
        }
      },
      {
        ep: "10",
        title: "De Yakuza a Amo de Casa T1 E10",
        src: "",
        subtitles: {
          es: "./anime/sustitulos/De-Yakuza-a-Amo-de-Casa-T1-E10.vtt",
          en: ""
        }
      }
    ]
  }
};

window.getCatalogPlaylist = function(showId, fallbackTitle) {
  const catalog = window.HIKARI_CATALOG || {};
  if (showId && catalog[showId] && Array.isArray(catalog[showId].episodes)) {
    return catalog[showId].episodes;
  }

  if (fallbackTitle) {
    const cleanTitle = String(fallbackTitle).trim().toLowerCase();
    for (const key of Object.keys(catalog)) {
      const entry = catalog[key];
      const matchesEp = (entry.episodes || []).some(
        (ep) => String(ep.title || "").trim().toLowerCase() === cleanTitle
      );
      if (matchesEp) {
        return entry.episodes;
      }
    }
  }

  return (catalog["yakuza-amo-de-casa"] && catalog["yakuza-amo-de-casa"].episodes) || [];
};
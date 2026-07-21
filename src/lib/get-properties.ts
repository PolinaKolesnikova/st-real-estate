import { XMLParser } from "fast-xml-parser";

const MOSCOW_DISTRICTS = [
  "арбат",
  "басманный",
  "замоскворечье",
  "красносельский",
  "мещанский",
  "пресненский",
  "таганский",
  "тверской",
  "хамовники",
  "якиманка",

  "аэропорт",
  "беговой",
  "бескудниковский",
  "войковский",
  "восточное дегунино",
  "головинский",
  "дмитровский",
  "западное дегунино",
  "коптево",
  "левобережный",
  "молжаниновский",
  "савеловский",
  "сокол",
  "тимирязевский",
  "ховрино",
  "хорошевский",

  "алексеевский",
  "алтуфьевский",
  "бабушкинский",
  "бибирево",
  "бутырский",
  "лианозово",
  "лосиноостровский",
  "марфино",
  "марьина роща",
  "останкинский",
  "отрадное",
  "ростокино",
  "свиблово",
  "северное медведково",
  "северный",
  "южное медведково",
  "ярославский",

  "богородское",
  "вешняки",
  "восточное измайлово",
  "восточный",
  "гольяново",
  "ивановское",
  "измайлово",
  "косино-ухтомский",
  "метрогородок",
  "новогиреево",
  "новокосино",
  "перово",
  "преображенское",
  "северное измайлово",
  "соколиная гора",
  "сокольники",

  "выхино-жулебино",
  "капотня",
  "кузьминки",
  "лефортово",
  "люблино",
  "марьино",
  "некрасовка",
  "нижегородский",
  "печатники",
  "рязанский",
  "текстильщики",
  "южнопортовый",

  "бирюлево восточное",
  "бирюлево западное",
  "братеево",
  "даниловский",
  "донской",
  "зябликово",
  "москворечье-сабурово",
  "нагатино-садовники",
  "нагатинский затон",
  "нагорный",
  "орехово-борисово северное",
  "орехово-борисово южное",
  "царицыно",
  "чертаново северное",
  "чертаново центральное",
  "чертаново южное",

  "академический",
  "гагаринский",
  "зюзино",
  "коньково",
  "котловка",
  "ломоносовский",
  "обручевский",
  "северное бутово",
  "теплый стан",
  "черемушки",
  "южное бутово",
  "ясенево",

  "внуково",
  "дорогомилово",
  "крылатское",
  "кунцево",
  "можайский",
  "ново-переделкино",
  "очаково-матвеевское",
  "проспект вернадского",
  "раменки",
  "солнцево",
  "тропарево-никулино",
  "филевский парк",
  "фили-давыдково",

  "куркино",
  "митино",
  "покровское-стрешнево",
  "северное тушино",
  "строгино",
  "хорошево-мневники",
  "щукино",
  "южное тушино",

  "крюково",
  "матушкино",
  "савелки",
  "силино",
  "старое крюково",

  "внуковское",
  "воскресенское",
  "десеновское",
  "кокошкино",
  "марушкинское",
  "московский",
  "мосрентген",
  "рязановское",
  "сосенское",
  "филимонковское",
  "щербинка",

  "москва",
  "москва-сити",
  "сити",
];

function normalizeType(type: string) {
  switch (type?.toLowerCase()) {
    case "house":
      return "Дом";

    case "квартира":
      return "Квартира";

    case "apartment":
      return "Квартира";

    case "участок":
      return "Участок";

    default:
      return "Недвижимость";
  }
}

function normalizeDistrict(
  district: string,
  locality: string,
  address: string
) {
  const text =
    `${district} ${locality} ${address}`.toLowerCase();

  const isMoscow =
    MOSCOW_DISTRICTS.some((item) =>
      text.includes(item)
    );

  return isMoscow
    ? "Москва"
    : "Подмосковье";
}

function createTitle(
  type: string,
  rooms: number
) {
  const normalizedType =
    normalizeType(type);

  if (normalizedType === "Квартира") {
    return `${rooms}-комнатная квартира`;
  }

  return normalizedType;
}

export async function getProperties() {
  try {
    const controller =
      new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 10000);

    const response = await fetch(
      "https://vladis.vt24.ru/advert-feed/410d865f-e958-4b5f-a419-8db307ce988b",
      {
        next: {
          revalidate: 300,
        },
        signal: controller.signal,
      }
    );

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(
        "Ошибка загрузки объектов"
      );
    }

    const xml = await response.text();

    const parser = new XMLParser({
      ignoreAttributes: false,
    });

    const data = parser.parse(xml);

    // Для диагностики
    console.log("Структура XML:");
    console.log(Object.keys(data));

    // Поддержка разных вариантов структуры XML
    const feed =
      data["realty-feed"] ||
      data.realtyFeed ||
      data.realty_feed ||
      data;

    let offers = feed.offer || [];

    if (!Array.isArray(offers)) {
      offers = [offers];
    }

    console.log("Количество объектов:", offers.length);

    if (offers.length > 0) {
      console.log("Первый объект:", {
        id: offers[0]["@_internal-id"],
        category: offers[0].category,
        locality:
          offers[0].location?.["locality-name"],
      });
    }

    return offers.map((offer: any) => {
      const locality =
        offer.location?.[
        "locality-name"
        ] || "";

      const district =
        offer.location?.district || "";

      const address =
        offer.location?.address || "";

      return {
        id:
          offer["@_internal-id"] ||
          offer["@internal-id"] ||
          crypto.randomUUID(),

        title: createTitle(
          offer.category || "",
          Number(offer.rooms || 0)
        ),

        type: normalizeType(
          offer.category || ""
        ),

        district: normalizeDistrict(
          district,
          locality,
          address
        ),

        realDistrict: district,

        deal: "Купить",

        rooms: Number(
          offer.rooms || 0
        ),

        area:
          offer.area?.value &&
            offer.area?.unit
            ? `${offer.area.value} ${offer.area.unit}`
            : "",

        floor:
          offer.floor &&
            offer["floors-total"]
            ? `${offer.floor}/${offer["floors-total"]}`
            : "",

        location: locality,

        address,

        price: Number(
          offer.price?.value || 0
        ),

        description:
          offer.description || "",

        image: Array.isArray(
          offer.image
        )
          ? offer.image[0]
          : offer.image || "",

        images: Array.isArray(
          offer.image
        )
          ? offer.image
          : offer.image
            ? [offer.image]
            : [],

        agent: {
          name:
            offer["sales-agent"]
              ?.name || "",

          phone:
            offer["sales-agent"]
              ?.phone || "",
        },

        features: [
          offer.mortgage &&
          "Подходит под ипотеку",

          offer[
          "heating-supply"
          ] && "Отопление",

          offer[
          "water-supply"
          ] && "Водоснабжение",

          offer["gas-supply"] &&
          "Газ",

          offer["parking-type"] &&
          "Парковка",

          offer.balcony &&
          "Балкон",

          offer.lift && "Лифт",
        ].filter(Boolean),

        renovation:
          offer.renovation || "",

        builtYear:
          offer["built-year"] || "",

        ceilingHeight:
          offer[
          "ceiling-height"
          ] || "",
      };
    });
  } catch (error) {
    console.error(
      "Ошибка загрузки объектов:",
      error
    );

    return [];
  }
}
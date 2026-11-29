import card_01 from "/Services/trans.webp";
import card_02 from "/Services/learning.webp";
import card_03 from "/Services/office.webp";
import card_04 from "/Services/voice.webp";
// import card_05 from '/Services/news.webp'
// import card_06 from '/Services/traveling.webp'
import card_07 from "/Services/cultural.webp";
import card_08 from "/Services/studying.webp";
// import card_09 from '/Services/languages.webp'
// import card_10 from '/Services/designing.webp'
// import card_11 from '/Services/economey.webp'
// import card_12 from '/Services/export.webp'

export interface ServiceCardItem {
  id: string;
  Image: string;
  link?: string;
  linkLabelKey?: string;
}

const Card: ServiceCardItem[] = [
  { id: "service-1", Image: card_01 },
  {
    id: "service-2",
    Image: card_02,
    link: "https://japaneseacademy.jp",
    linkLabelKey: "Visit-japanese-academy",
  },
  {
    id: "service-3",
    Image: card_03,
    link: "https://arabicsc.com/",
    linkLabelKey: "Visit-arabic-center",
  },
  {
    id: "service-4",
    Image: card_04,
    link: "https://arabesc.jp",
    linkLabelKey: "Visit-arabesc",
  },
  { id: "service-5", Image: card_07 },
  { id: "service-6", Image: card_08 },
];

export default Card;
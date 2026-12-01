import { contact } from "./site";

export interface PrivacyLink {
  label: string;
  href: string;
  external?: boolean;
  /** 連往獨立子專案（非 Astro ClientRouter 頁面）時使用完整頁面載入。 */
  reload?: boolean;
}

export type PrivacyPart = string | { link: PrivacyLink };

export interface PrivacyItem {
  label?: string;
  parts: PrivacyPart[];
}

export interface PrivacySection {
  title: string;
  paragraphs?: string[];
  items?: PrivacyItem[];
}

export interface PrivacyPageData {
  title: string;
  description: string;
  updatedAt: string;
  intro: string;
  sections: PrivacySection[];
}

/** 個人網站隱私權政策文案。 */
export const privacyPage: PrivacyPageData = {
  title: "隱私權政策",
  description:
    "說明 Mandy 的個人網站（mtwmt.com）如何處理流量統計、Google AdSense 廣告 Cookie 與聯絡資訊。",
  updatedAt: "2026/12/02",
  intro:
    "歡迎造訪 Mandy 的個人網站（mtwmt.com，以下簡稱本網站）。本頁面說明本網站在流量分析、廣告放送與聯絡交流時如何處理相關資訊。",
  sections: [
    {
      title: "一、資料收集與使用",
      items: [
        {
          label: "網站流量分析：",
          parts: [
            "本網站使用 Google Analytics 收集去識別化與彙總流量統計（例如瀏覽頁面、裝置類型、約略地區與訪客來源），僅用於了解內容閱讀狀況與改善網站體驗。",
          ],
        },
        {
          label: "聯絡表單與信件：",
          parts: [
            "當您透過「與我聯絡」表單或電子郵件主動聯繫 Mandy 時，所填寫的姓名、電子信箱、電話、LINE ID 與訊息內容會經 Google Apps Script 傳送並由 Mandy 留存，僅用於回覆您的詢問或合作聯繫，不會用於其他用途或轉售予第三方。如需查詢、更正或刪除先前提供的聯絡資訊，歡迎來信聯繫處理。",
          ],
        },
        {
          label: "瀏覽器本機設定：",
          parts: [
            "本網站會使用瀏覽器的 LocalStorage 記住您選擇的介面偏好（例如白天／夜晚或深淺色模式），資料僅儲存在您的裝置上。",
          ],
        },
      ],
    },
    {
      title: "二、Cookie、Google Analytics 與 Google AdSense 廣告",
      paragraphs: [
        "本網站使用 Cookie 及類似技術進行 Google Analytics 流量分析與 Google AdSense 廣告放送（以支應網站維運與內容創作）。Google 及其廣告合作夥伴可能會使用 Cookie，根據您先前造訪本網站或其他網站的紀錄，向您放送相關廣告。",
      ],
      items: [
        {
          parts: [
            "了解 Google 如何使用透過本網站收集的資訊，請參閱 ",
            {
              link: {
                label: "Google 如何使用合作夥伴網站資訊",
                href: "https://policies.google.com/technologies/partner-sites",
                external: true,
              },
            },
            "；若不希望瀏覽資料被 Google Analytics 記錄，可安裝 ",
            {
              link: {
                label: "Google Analytics 不透露資訊瀏覽器外掛程式",
                href: "https://tools.google.com/dlpage/gaoptout",
                external: true,
              },
            },
            "。",
          ],
        },
        {
          parts: [
            "您可以隨時前往 ",
            {
              link: {
                label: "Google 廣告設定",
                href: "https://www.google.com/settings/ads",
                external: true,
              },
            },
            " 管理或停用 Google 個人化廣告，並參閱 ",
            {
              link: {
                label: "Google 廣告技術政策",
                href: "https://policies.google.com/technologies/ads",
                external: true,
              },
            },
            "。",
          ],
        },
        {
          parts: [
            "您也可以前往 ",
            {
              link: {
                label: "aboutads.info",
                href: "https://www.aboutads.info/choices/",
                external: true,
              },
            },
            "（歐洲地區為 ",
            {
              link: {
                label: "youronlinechoices.eu",
                href: "https://www.youronlinechoices.eu/",
                external: true,
              },
            },
            "）停用第三方廣告廠商用於個人化廣告的 Cookie。",
          ],
        },
        {
          parts: [
            "您也可透過瀏覽器設定限制、阻擋或清除 Cookie，停用後仍可正常瀏覽本網站文章與內容。",
          ],
        },
      ],
    },
    {
      title: "三、第三方服務與外部連結",
      paragraphs: [
        "本網站整合的第三方服務（包含 Google Analytics、Google AdSense 與用於接收聯絡表單的 Google Apps Script），各有其獨立的隱私權保護規範：",
      ],
      items: [
        {
          parts: [
            "Google 服務相關規範：",
            {
              link: {
                label: "Google 隱私權政策",
                href: "https://policies.google.com/privacy",
                external: true,
              },
            },
            "。",
          ],
        },
        {
          parts: [
            "站內部分外部連結或獨立子專案工具（例如 ",
            {
              link: {
                label: "報價單產生器隱私權政策",
                href: "/price-generator/privacy",
                reload: true,
              },
            },
            "）各自適用該網站或工具的隱私權政策，建議於使用時一併參閱。",
          ],
        },
      ],
    },
    {
      title: "四、政策更新與聯絡方式",
      paragraphs: [
        "本隱私權政策可能隨網站功能或法規需求不定期修訂，更新後將直接公告於本頁面並註明最後更新日期。",
      ],
      items: [
        {
          parts: [
            "若對本政策、資料處理或查詢刪除個人聯絡資訊有任何需求，歡迎前往 ",
            {
              link: {
                label: "與我聯絡",
                href: "/contact/",
              },
            },
            ` 或來信至 ${contact.email}。`,
          ],
        },
      ],
    },
  ],
};

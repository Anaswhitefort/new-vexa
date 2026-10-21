import { SocialMediaProfiles } from "@/components/SocialMedia";
import { shopifyUrl } from "@/lib/business";

export const navigation = [
  {
    title: "Work",
    links: [
      { title: "Twistshake", href: "/work/" },
      { title: "Ginjer & Lace", href: "/work/" },
      { title: "Myatelier", href: "/work/" },
      {
        title: (
          <>
            See all <span aria-hidden="true">&rarr;</span>
          </>
        ),
        href: "/work",
      },
    ],
  },
  {
    title: "Company",
    links: [
      { title: "About", href: "/about" },
      { title: "Process", href: "/process" },
      { title: "Shopify Services", href: shopifyUrl, external: true },
      { title: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: SocialMediaProfiles,
  },
];

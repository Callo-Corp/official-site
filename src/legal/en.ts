import { LEGAL_EMAIL, PRIVACY_EMAIL } from "@/constants";

import type { LegalContent } from "./types";

export default {
  terms: {
    intro:
      "These Terms of Use and Liability govern your access to and use of the Callo app, website and related services. Please read them carefully: they define what Callo does, what Callo does not do and who is responsible for what.",
    before: [
      {
        heading: "Acceptance of these terms",
        paragraphs: [
          "By creating an account, accessing or using Callo, you declare that you have read, understood and accepted these terms and the Privacy Policy for your account type. If you do not agree, do not use Callo.",
          "Acceptance is given electronically and has the same legal effect as a signed document.",
        ],
      },
      {
        heading: "What Callo is and what Callo is not",
        paragraphs: [
          "Callo is a technology platform that connects customers to independent partners: drivers, restaurants and service professionals. Callo provides the software, the matching, the payment flow and the support tools.",
          "Callo is not a transportation company, a restaurant or a service provider. Callo does not drive vehicles, does not prepare food and does not perform services. Each ride, order or service is provided directly by the independent partner, who is solely responsible for it.",
          "There is no employment, partnership, agency, franchise or exclusivity relationship between Callo and any partner. Partners act on their own behalf, at their own risk and with full autonomy over when, where and whether they work.",
        ],
      },
      {
        heading: "Account and eligibility",
        paragraphs: [
          "You must be at least 18 years old and have full legal capacity to create an account.",
          "You must provide true, complete and up-to-date information and keep your sign-in credentials confidential. You are responsible for all activity carried out through your account.",
          "Each person may hold only one account per account type. Accounts are personal and may not be transferred, sold or shared.",
        ],
      },
    ],
    byAudience: {
      customer: [
        {
          heading: "Requests and prices",
          paragraphs: [
            "Before you confirm a request, Callo shows an estimated price. The final amount may change because of route changes, added stops, waiting time, tolls or other factors shown in the app.",
            "Platform service fees are displayed in the app before confirmation.",
          ],
        },
        {
          heading: "Payments, cancellations and pending amounts",
          paragraphs: [
            "Card and Pix payments are processed by Stripe, our payment provider. Cash payments are made directly to the partner.",
            "Cancelling after a partner has accepted, or not showing up after the driver has arrived and waited the time shown in the app, may result in cancellation or no-show fees.",
            "Any pending amount, such as an unpaid fee, must be settled before you can make new requests.",
          ],
        },
        {
          heading: "Your conduct",
          paragraphs: [
            "Treat partners with respect, follow safety rules such as wearing a seat belt and do not carry illegal items or ask partners to break the law.",
            "You are responsible for any damage you cause to the vehicle, the partner or third parties, including cleaning costs.",
            "Callo is not responsible for objects forgotten in vehicles or at service locations, but will help put you in touch with the partner when possible.",
          ],
        },
        {
          heading: "Responsibility of partners",
          paragraphs: [
            "Rides, food and services are provided by independent partners. Callo does not guarantee the quality, punctuality, suitability or result of what partners provide.",
            "Restaurants are responsible for the quality, hygiene, ingredients and allergen information of their food. Professionals are responsible for the technical execution and warranty of their services.",
            "These terms do not remove any right you have under the Brazilian Consumer Defense Code (Law 8,078/1990) that cannot legally be waived.",
          ],
        },
      ],
      driver: [
        {
          heading: "Requirements to drive",
          paragraphs: [
            "You must hold a valid Brazilian driver's license (CNH) in the appropriate category with the remark for paid activity (EAR), and keep it valid while using Callo.",
            "Your vehicle must be registered and licensed (CRLV), in good mechanical, safety and cleanliness condition, and meet every requirement of federal law (including Laws 12,587/2012 and 13,640/2018) and of the municipality where you operate.",
            "All documents you submit must be true and current. Document review by Callo is only an internal step for platform access and does not transfer to Callo any responsibility for your license, your vehicle or your driving.",
          ],
        },
        {
          heading: "Independent activity",
          paragraphs: [
            "You are an independent professional. You decide if and when to go online, which offers to accept and which to decline. There is no subordination, schedule, salary, minimum hours or exclusivity.",
            "You bear all costs of your activity, including fuel, maintenance, vehicle financing or rental, phone, mobile data, insurance, taxes and social security contributions.",
          ],
        },
        {
          heading: "Accidents and damages: your sole responsibility",
          paragraphs: [
            "You are solely and exclusively responsible for driving and operating your vehicle. Callo does not own, operate, maintain, inspect or control your vehicle and is not present during the ride.",
            "Any accident, collision, injury, death, material damage or moral damage involving your vehicle, caused to passengers, pedestrians, other drivers, other vehicles, public or private property or any third party, is your sole responsibility, whether it happens during a ride, on the way to a pickup or at any other time.",
            "To the fullest extent permitted by law, Callo is not liable, jointly, subsidiarily or in any other way, for these events. If Callo is sued, charged or held liable because of your conduct, you must reimburse Callo in full under the Indemnification section.",
            "Traffic fines, license points, vehicle seizure, towing, tolls, parking and any violation of traffic law (Law 9,503/1997) are your responsibility.",
          ],
        },
        {
          heading: "Insurance",
          paragraphs: [
            "You must keep all insurance required by law for your vehicle and activity. We strongly recommend insurance covering passenger personal accidents (APP) and third-party liability (RCF).",
            "Callo does not provide insurance of any kind unless expressly offered in writing, and the absence of insurance does not shift any liability to Callo.",
          ],
        },
        {
          heading: "Safety and conduct",
          paragraphs: [
            "Never drive under the influence of alcohol or drugs, while excessively tired or while handling your phone in a way prohibited by law. Respect speed limits and traffic rules at all times.",
            "Do not carry passengers or items beyond what was requested, do not carry weapons and never discriminate against anyone.",
            "Trip actions such as arrival, start and no-show are verified against your real location. Falsifying or simulating your location is fraud and leads to immediate suspension.",
          ],
        },
        {
          heading: "Earnings, commission and payouts",
          paragraphs: [
            "Before you accept an offer, the app shows your estimated net earnings, already deducting Callo's commission.",
            "Payouts for card and Pix rides are made through Stripe Connect. You must complete Stripe's identity verification before going online and receiving transfers.",
            "On cash rides, you collect the full amount from the customer and owe Callo the commission and service fee. These amounts are deducted from your next transfers. While your outstanding balance is above the limit shown in the app, you will not receive cash offers. You may also pay the balance in the app.",
          ],
        },
        {
          heading: "When payouts arrive",
          paragraphs: [
            "Card and Pix rides: after the ride is completed and the customer's payment is confirmed, your share is automatically transferred to your Stripe account, usually within a few minutes. If a transfer fails, it is retried automatically.",
            "From your Stripe account to your bank: the balance is paid out according to Stripe's payout schedule for your account. Funds may take a few days to become available, depending on the payment method, and the bank usually credits the payout 1 to 2 business days after it is sent. Weekends and bank holidays may add time.",
            "Cash rides: you receive the money from the customer at the end of the ride, so there is no payout. Only the commission you owe is recorded and deducted from your next transfers.",
            "A payout may be delayed or withheld while your identity verification is pending, while there is an outstanding balance to deduct, or in case of refunds, disputes or suspected fraud related to the ride.",
            "The earnings screen shows the status of each amount: pending, paid, transferred or refunded. Callo is not responsible for delays caused by Stripe, banks or incorrect bank details you provide.",
          ],
          references: [
            {
              label: "Stripe: payout timing",
              href: "https://docs.stripe.com/payouts",
            },
            {
              label: "Stripe Connected Account Agreement",
              href: "https://stripe.com/legal/connect-account",
            },
          ],
        },
        {
          heading: "Taxes",
          paragraphs: [
            "You are solely responsible for declaring your income and paying all taxes and contributions arising from your activity.",
          ],
        },
      ],
      fooder: [
        {
          heading: "Requirements for restaurants",
          paragraphs: [
            "You may operate with a CPF or CNPJ and must hold all licenses, permits and sanitary authorizations required to prepare and sell food where you operate.",
          ],
        },
        {
          heading: "Responsibility for food",
          paragraphs: [
            "You are solely responsible for the quality, safety, hygiene, preparation, storage, ingredients, allergen information and packaging of everything you sell, and for the accuracy of your menu, photos and prices.",
            "Any illness, allergic reaction, injury or damage caused by your products is your sole responsibility, and you must answer directly to customers and authorities for it.",
            "Orders must be packed in a closed, sealed way suitable for transport. When delivery is made by a driver, the driver is responsible for the transport.",
          ],
        },
        {
          heading: "Fees, payouts and invoices",
          paragraphs: [
            "Callo charges a commission on each order, shown in your partner terms in the app. Payouts are made through Stripe Connect after identity verification.",
            "You are responsible for issuing invoices (notas fiscais) to customers and for all taxes on your sales.",
          ],
        },
        {
          heading: "When payouts arrive",
          paragraphs: [
            "After the order is completed and the customer's payment is confirmed, your share is automatically transferred to your Stripe account, usually within a few minutes.",
            "From your Stripe account to your bank, the balance is paid out according to Stripe's payout schedule for your account. Funds may take a few days to become available, depending on the payment method, and the bank usually credits the payout 1 to 2 business days after it is sent. Weekends and bank holidays may add time.",
            "A payout may be delayed or withheld while your identity verification is pending, or in case of refunds, disputes or suspected fraud. Callo is not responsible for delays caused by Stripe, banks or incorrect bank details you provide.",
          ],
          references: [
            {
              label: "Stripe: payout timing",
              href: "https://docs.stripe.com/payouts",
            },
            {
              label: "Stripe Connected Account Agreement",
              href: "https://stripe.com/legal/connect-account",
            },
          ],
        },
      ],
      servicer: [
        {
          heading: "Requirements for professionals",
          paragraphs: [
            "You must have the qualifications, registrations and certifications required for the services you offer, such as the safety training required for electrical work, as well as your own tools and protective equipment.",
          ],
        },
        {
          heading: "Responsibility for services",
          paragraphs: [
            "You are solely responsible for the technical execution, safety and result of your services, for the materials you use and for the warranty owed to the customer.",
            "Any damage caused to the customer's property, to third parties or to yourself and your helpers during a service, including work accidents, is your sole responsibility. Callo is not present at the service location and does not supervise your work.",
          ],
        },
        {
          heading: "Prices, payouts and taxes",
          paragraphs: [
            "Payouts are made through Stripe Connect after identity verification, with Callo's commission deducted as shown in the app.",
            "You are responsible for issuing fiscal documents and paying all taxes on your services.",
            "When travel to the service involves a Callo driver, the driver terms apply to that trip.",
          ],
        },
        {
          heading: "When payouts arrive",
          paragraphs: [
            "After the service is completed and the customer's payment is confirmed, your share is automatically transferred to your Stripe account, usually within a few minutes.",
            "From your Stripe account to your bank, the balance is paid out according to Stripe's payout schedule for your account. Funds may take a few days to become available, depending on the payment method, and the bank usually credits the payout 1 to 2 business days after it is sent. Weekends and bank holidays may add time.",
            "A payout may be delayed or withheld while your identity verification is pending, or in case of refunds, disputes or suspected fraud. Callo is not responsible for delays caused by Stripe, banks or incorrect bank details you provide.",
          ],
          references: [
            {
              label: "Stripe: payout timing",
              href: "https://docs.stripe.com/payouts",
            },
            {
              label: "Stripe Connected Account Agreement",
              href: "https://stripe.com/legal/connect-account",
            },
          ],
        },
      ],
    },
    after: [
      {
        heading: "Prohibited conduct",
        paragraphs: [
          "You may not use Callo to commit fraud, provide false information, harass, threaten or discriminate against anyone, carry out illegal activities, arrange payments outside the app to avoid fees, create multiple accounts, or copy, decompile or interfere with the platform.",
        ],
      },
      {
        heading: "Ratings",
        paragraphs: [
          "Customers and partners rate each other after each request. Ratings must be honest. Consistently low ratings may limit access to the platform.",
        ],
      },
      {
        heading: "Suspension and termination",
        paragraphs: [
          "Callo may suspend or deactivate an account, temporarily or permanently, in case of breach of these terms, risk to the safety of any person, suspected fraud, unpaid amounts, invalid documents or a legal or judicial order.",
          "You may close your account at any time. Amounts owed before closing remain due.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "Callo is provided as available. Callo does not guarantee that the platform will be uninterrupted or error free, nor that a partner or request will always be available.",
          "To the fullest extent permitted by law, Callo is not liable for acts or omissions of customers, partners or third parties; for indirect damages, lost profits or lost opportunities; or for failures caused by internet providers, GPS, mobile devices, payment providers or other services outside Callo's control.",
          "Where Callo's liability cannot be excluded, it is limited to the amount paid to Callo in fees for the specific request that gave rise to the claim.",
        ],
      },
      {
        heading: "Indemnification",
        paragraphs: [
          "You agree to defend, indemnify and hold harmless Callo, its partners, officers and employees from any claim, lawsuit, fine, labor claim, loss, cost or legal fees arising from your use of Callo, your breach of these terms or the law, or any damage you cause to another person.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The Callo name, logo, app, website and all their content belong to Callo. You receive a personal, revocable and non-transferable license to use the app only for its intended purpose.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "We may update these terms. Relevant changes will be communicated in the app or by email before taking effect. Continuing to use Callo after that means you accept the new version.",
        ],
      },
      {
        heading: "Governing law and jurisdiction",
        paragraphs: [
          "These terms are governed by the laws of the Federative Republic of Brazil. Disputes will be settled in the courts of the district of Callo's headquarters, except when the law guarantees the consumer the right to file in their own domicile.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [`Questions about these terms: ${LEGAL_EMAIL}.`],
      },
    ],
  },
  privacy: {
    intro:
      "This Privacy Policy explains which personal data Callo collects, why, with whom it is shared and how you can exercise your rights under the Brazilian General Data Protection Law (LGPD, Law 13,709/2018).",
    before: [
      {
        heading: "Who is responsible for your data",
        paragraphs: [
          `Callo is the controller of the personal data processed through the app and website. You can reach our data protection officer at ${PRIVACY_EMAIL}.`,
        ],
      },
      {
        heading: "Data we collect from every account",
        paragraphs: [
          "Identification and contact: name, email, phone number and profile photo.",
          "Sign-in: data shared by the sign-in provider you choose, such as Google or Apple, limited to what is needed to identify you.",
          "Device and usage: device model, operating system, IP address, notification token, app version, access logs and how you use the app.",
          "Support: messages, cancellation reasons and incident reports you send us.",
        ],
      },
    ],
    byAudience: {
      customer: [
        {
          heading: "Data specific to customers",
          paragraphs: [
            "Location: pickup and destination addresses and, while a request is active, your location to support the pickup.",
            "Requests: history of rides, orders and services, prices, ratings given and received.",
            "Payments: card and Pix data are collected and stored by Stripe. Callo receives only what is necessary, such as card brand, last digits and payment status, plus any pending amounts.",
          ],
          references: [
            {
              label: "Stripe Privacy Policy",
              href: "https://stripe.com/privacy",
            },
          ],
        },
      ],
      driver: [
        {
          heading: "Data specific to drivers",
          paragraphs: [
            "Documents: driver's license (CNH), CPF, profile photo, vehicle registration (CRLV), plate, model and color, and their review status.",
            "Location: while you are online and during trips, the app collects your precise location, including in the background, to send offers, show your position to the customer, calculate distances and verify trip actions. We also record whether the device reports a simulated location.",
            "Payouts: identity and bank data for payouts are collected directly by Stripe Connect. Callo receives the verification status and payout information.",
            "Activity: trips, offers accepted and declined, earnings, cash balances owed, ratings and reports.",
          ],
          references: [
            {
              label: "Stripe Privacy Policy",
              href: "https://stripe.com/privacy",
            },
          ],
        },
      ],
      fooder: [
        {
          heading: "Data specific to restaurants",
          paragraphs: [
            "Establishment: CPF or CNPJ, establishment name, address, opening hours, menu and prices, and data of the person responsible.",
            "Payouts: identity and bank data are collected by Stripe Connect. Callo receives the verification status and payout information.",
            "Activity: orders, ratings and reports.",
          ],
          references: [
            {
              label: "Stripe Privacy Policy",
              href: "https://stripe.com/privacy",
            },
          ],
        },
      ],
      servicer: [
        {
          heading: "Data specific to professionals",
          paragraphs: [
            "Professional: CPF or CNPJ, services offered, qualifications and certifications, and service area.",
            "Location: your location during travel to and execution of an accepted service.",
            "Payouts: identity and bank data are collected by Stripe Connect. Callo receives the verification status and payout information.",
            "Activity: services, ratings and reports.",
          ],
          references: [
            {
              label: "Stripe Privacy Policy",
              href: "https://stripe.com/privacy",
            },
          ],
        },
      ],
    },
    after: [
      {
        heading: "How we use your data",
        paragraphs: [
          "To create and manage your account; connect customers and partners; calculate prices, fees and earnings; process payments and payouts; provide support; prevent fraud and protect the safety of users; comply with legal obligations; and improve the app.",
        ],
      },
      {
        heading: "Legal bases",
        paragraphs: [
          "We process data to perform the contract with you, to comply with legal and regulatory obligations, for the regular exercise of rights in legal proceedings, for fraud prevention and safety, based on our legitimate interest and, when required, with your consent, which you can withdraw at any time.",
        ],
      },
      {
        heading: "Sharing",
        paragraphs: [
          "With the other party of a request, only what is needed: for example, name, photo, rating, vehicle and real-time location during the request.",
          "With service providers that operate on our behalf, such as Stripe for payments and cloud, mapping and notification providers.",
          "With public authorities when required by law, regulation or court order, and to protect the rights and safety of Callo and its users.",
          "Callo does not sell personal data.",
        ],
      },
      {
        heading: "International transfer",
        paragraphs: [
          "Some providers, such as Stripe, may process data outside Brazil. These transfers follow the safeguards required by the LGPD.",
        ],
      },
      {
        heading: "Retention",
        paragraphs: [
          "We keep data while your account is active and for as long as needed to meet legal obligations, such as keeping access logs for at least six months as required by the Brazilian Internet Civil Framework (Law 12,965/2014), and for tax and accounting purposes.",
          "Detailed location history and expired sessions are automatically deleted after a limited period.",
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "We use encryption in transit, access control and restricted access to private documents, which only authorized reviewers can see. No system is completely secure, so keep your device and credentials protected.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Under the LGPD you may request confirmation of processing, access, correction, anonymization, blocking or deletion of unnecessary data, portability, information about sharing, and withdrawal of consent.",
          `Send your request to ${PRIVACY_EMAIL}. We may ask for information to confirm your identity. You may also file a complaint with the National Data Protection Authority (ANPD).`,
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "Callo accounts are for people aged 18 or older. We do not knowingly collect data from children.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this policy. Relevant changes will be communicated in the app or by email.",
        ],
      },
    ],
  },
} satisfies LegalContent;

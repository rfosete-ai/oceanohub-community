# OceanoHub Community · বাংলা

> **মাত্র 208 MiB RAM-এ চলেছে OceanoHub**
>
> সোয়াপ ছাড়া Debian 12 ভার্চুয়াল মেশিনে 0.6.0 সংস্করণটি 360টি HTTP অনুরোধের উত্তর দিয়েছে। ছয় দফা পরীক্ষার প্রতিবার একটি 1 MiB পৃষ্ঠা প্রকাশ করে আগের সংস্করণ ফিরিয়ে আনা হয়েছে। [GitHub Actions ↗](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)

[ইনস্টলেশন নির্দেশিকা](../cloud/bn.md) · [ডেমো](https://oceanohub.com/apps/oceanohub-community/demo/) · [VM পরিকল্পনা](https://oceanohub.com/apps/oceanohub-community/planejador/) · [🌐 40](../../README.md#readme-languages)

**[WordPress · `main` · ওয়েবসাইট · ব্লগ · দোকান](../WORDPRESS.md)** · আলাদা ডোমেইন বা সাবডোমেইন ব্যবহার করুন। দোকানে পেমেন্ট চালু না করেই WooCommerce ইনস্টল করা হয়। [📷](../GALERIA.md#wordpress)

## হোস্টিং প্যানেলের তুলনা

| প্যানেল | লাইসেন্স | সার্ভারের RAM | মূল ব্যবহার |
| --- | --- | --- | --- |
| **[OceanoHub Community](https://oceanohub.com/apps/oceanohub-community/)** | বিনামূল্যে · [MIT](../../LICENSE) | **[208 MiB](https://github.com/rfosete-ai/oceanohub-community/actions/runs/51931282272/job/160560658401)** | একটি স্থির সাইট ও আগের সংস্করণ ফিরিয়ে আনার সুবিধা |
| [cPanel Solo Cloud](https://docs.cpanel.net/installation-guide/system-requirements-ubuntu/) | সশুল্ক | 2 GB (Ubuntu) | ইমেল ও ডেটাবেসসহ একটি অ্যাকাউন্ট |
| [Plesk Web Admin](https://docs.plesk.com/en/release-notes/system-requirements/) | সশুল্ক | 1 GB + 1 GB swap (Linux) | সর্বোচ্চ 10টি ডোমেন |
| [aaPanel](https://www.aapanel.com/index-sub-sj.html) | বিনামূল্যে বা Pro | 512 MB | LAMP / LEMP |
| [HestiaCP](https://hestiacp.com/docs/introduction/getting-started) | বিনামূল্যে | 1 GB (SpamAssassin + ClamAV ছাড়া) | DNS, ইমেল ও ব্যাকআপ |
| [CloudPanel](https://www.cloudpanel.io/docs/v2/requirements/) | বিনামূল্যে | 2 GB | HTML · PHP · Node.js |
| [Coolify](https://coolify.io/docs/start-with-self-hosted) | নিজের সার্ভারে বিনামূল্যে | 2 GB (প্রস্তাবিত) | Git দিয়ে ডেপ্লয়মেন্ট ও কন্টেইনার ব্যবস্থাপনা |

পরীক্ষায় সফল ভার্চুয়াল মেশিনগুলোর মধ্যে সবচেয়ে কম RAM ছিল 208 MiB। বাস্তব ব্যবহারে আরও মেমরি লাগতে পারে। অন্য সংখ্যাগুলো সরবরাহকারীদের চাহিদা বা সুপারিশ থেকে নেওয়া। [পরীক্ষার পদ্ধতি ও তথ্যসূত্র](../COMPARE.md)

OceanoHub Community হলো [OceanoHub](https://oceanohub.com/)-এর বিনামূল্যের ওপেন সোর্স Lite সংস্করণ। পূর্ণ সংস্করণের সোর্স কোড ব্যক্তিগত থাকে। Rust-এ তৈরি এই সংস্করণটি উন্নত করে [পরিবর্তন পাঠাতে পারেন](../../CONTRIBUTING.md)।
